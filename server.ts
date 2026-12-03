import crypto from 'crypto';
import express, { NextFunction, Request, Response } from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { createServer as createViteServer } from 'vite';
import {
  consultationSchema,
  FIRESTORE_ID_REGEX,
  sanitizeInput,
  stripHeaderBreaks,
} from './src/lib/validation.ts';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

interface RateLimitEntry {
  timestamps: number[];
}

const MAX_RATE_LIMIT_BUCKETS = 5000;
const MAX_JSON_BODY_BYTES = 16 * 1024;
const DEDUP_WINDOW_MS = 15 * 60_000;
const MAX_DEDUP_ENTRIES = 2000;
const DANGEROUS_OBJECT_KEYS = new Set(['__proto__', 'constructor', 'prototype']);
const STATE_CHANGING_METHODS = new Set(['POST', 'PUT', 'PATCH', 'DELETE']);

function extractClientIp(req: Request): string {
  // Rely strictly on Express trusted proxy calculation (trust proxy = 1) rather than spoofable raw headers.
  return (req.ip || req.socket.remoteAddress || 'unknown').slice(0, 64);
}

function createSlidingWindowRateLimiter(options: {
  windowMs: number;
  maxRequests: number;
  message: string;
}) {
  const buckets = new Map<string, RateLimitEntry>();

  const pruneOldEntries = (now: number) => {
    for (const [key, entry] of buckets.entries()) {
      const fresh = entry.timestamps.filter((ts) => now - ts < options.windowMs);
      if (fresh.length === 0) {
        buckets.delete(key);
      } else {
        entry.timestamps = fresh;
      }
    }
  };

  return (req: Request, res: Response, next: NextFunction) => {
    const now = Date.now();
    if (buckets.size >= MAX_RATE_LIMIT_BUCKETS) {
      pruneOldEntries(now);
      if (buckets.size >= MAX_RATE_LIMIT_BUCKETS) {
        const oldestKey = buckets.keys().next().value;
        if (oldestKey) buckets.delete(oldestKey);
      }
    }

    const clientIp = extractClientIp(req);
    const existing = buckets.get(clientIp);
    const recent = existing
      ? existing.timestamps.filter((ts) => now - ts < options.windowMs)
      : [];

    if (recent.length >= options.maxRequests) {
      const oldestInWindow = recent[0] ?? now;
      const retryAfterSeconds = Math.max(
        1,
        Math.ceil((options.windowMs - (now - oldestInWindow)) / 1000)
      );
      res.setHeader('Retry-After', String(retryAfterSeconds));
      return res.status(429).json({
        ok: false,
        error: options.message,
      });
    }

    recent.push(now);
    buckets.set(clientIp, { timestamps: recent });
    return next();
  };
}

function createBoundedDeduplicator(ttlMs: number, maxEntries: number) {
  const seen = new Map<string, number>();

  const prune = (now: number) => {
    for (const [key, expiresAt] of seen.entries()) {
      if (expiresAt <= now) {
        seen.delete(key);
      }
    }
    while (seen.size >= maxEntries) {
      const oldestKey = seen.keys().next().value;
      if (!oldestKey) break;
      seen.delete(oldestKey);
    }
  };

  return {
    hasAny(keys: string[]): boolean {
      const now = Date.now();
      for (const key of keys) {
        const exp = seen.get(key);
        if (exp && exp > now) {
          return true;
        }
        if (exp && exp <= now) {
          seen.delete(key);
        }
      }
      return false;
    },
    markAll(keys: string[]): void {
      const now = Date.now();
      if (seen.size >= maxEntries) {
        prune(now);
      }
      const expiresAt = now + ttlMs;
      for (const key of keys) {
        seen.set(key, expiresAt);
      }
    },
  };
}

function sha256Hex(value: string): string {
  return crypto.createHash('sha256').update(value).digest('hex');
}

function hasDangerousKeys(value: unknown, depth = 0): boolean {
  if (depth > 8 || value === null || typeof value !== 'object') {
    return false;
  }
  if (Array.isArray(value)) {
    return value.some((item) => hasDangerousKeys(item, depth + 1));
  }
  for (const key of Object.keys(value)) {
    if (DANGEROUS_OBJECT_KEYS.has(key)) {
      return true;
    }
    if (
      Object.prototype.hasOwnProperty.call(value, key) &&
      hasDangerousKeys((value as Record<string, unknown>)[key], depth + 1)
    ) {
      return true;
    }
  }
  return false;
}

function isPrivateOrLoopbackHost(hostname: string): boolean {
  const host = hostname.trim().toLowerCase().replace(/^\[|\]$/g, '');
  if (
    !host ||
    host === 'localhost' ||
    host.endsWith('.localhost') ||
    host.endsWith('.local') ||
    host.endsWith('.internal') ||
    host === '::1' ||
    host === '0:0:0:0:0:0:0:1' ||
    host.startsWith('fe80:') ||
    host.startsWith('fc00:') ||
    host.startsWith('fd00:')
  ) {
    return true;
  }

  const ipv4Match = host.match(/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/);
  if (ipv4Match) {
    const a = Number(ipv4Match[1]);
    const b = Number(ipv4Match[2]);
    if (a === 10 || a === 127 || a === 0) return true;
    if (a === 169 && b === 254) return true;
    if (a === 172 && b >= 16 && b <= 31) return true;
    if (a === 192 && b === 168) return true;
    if (a === 100 && b >= 64 && b <= 127) return true;
  }

  return false;
}

function isSafeHttpsUrl(raw: string | undefined): raw is string {
  if (!raw) return false;
  try {
    const parsed = new URL(raw);
    if (parsed.protocol !== 'https:' || !parsed.hostname) return false;
    if (parsed.username || parsed.password) return false;
    if (isPrivateOrLoopbackHost(parsed.hostname)) return false;
    return true;
  } catch {
    return false;
  }
}

function isAllowedApiOrigin(req: Request): boolean {
  const fetchSite = String(req.headers['sec-fetch-site'] || '').toLowerCase();
  const originHeader =
    typeof req.headers.origin === 'string' ? req.headers.origin.trim() : '';
  const refererHeader =
    typeof req.headers.referer === 'string' ? req.headers.referer.trim() : '';

  let candidateOrigin = originHeader;
  if (!candidateOrigin && refererHeader) {
    try {
      candidateOrigin = new URL(refererHeader).origin;
    } catch {
      return false;
    }
  }

  if (fetchSite === 'cross-site' && !candidateOrigin) {
    return false;
  }

  // Non-browser / same-origin requests without Origin/Referer headers are only permitted when Sec-Fetch-Site isn't cross-site
  if (!candidateOrigin) {
    return fetchSite !== 'cross-site';
  }

  let parsedOrigin: URL;
  try {
    parsedOrigin = new URL(candidateOrigin);
  } catch {
    return false;
  }

  const hostHeader =
    (typeof req.headers['x-forwarded-host'] === 'string'
      ? req.headers['x-forwarded-host'].split(',')[0].trim()
      : '') || req.get('host') || '';

  if (hostHeader && parsedOrigin.host.toLowerCase() === hostHeader.toLowerCase()) {
    return true;
  }

  if (isSafeHttpsUrl(process.env.APP_URL)) {
    const appOrigin = new URL(process.env.APP_URL).origin;
    if (parsedOrigin.origin.toLowerCase() === appOrigin.toLowerCase()) {
      return true;
    }
  }

  const hostname = parsedOrigin.hostname.toLowerCase();
  if (
    hostname === 'localhost' ||
    hostname === '127.0.0.1' ||
    hostname === 'globaleduexp.com' ||
    hostname.endsWith('.globaleduexp.com') ||
    hostname.endsWith('.run.app') ||
    hostname.endsWith('.web.app') ||
    hostname.endsWith('.firebaseapp.com')
  ) {
    return (
      parsedOrigin.protocol === 'https:' ||
      hostname === 'localhost' ||
      hostname === '127.0.0.1'
    );
  }

  return false;
}

async function fetchRelayWithTimeout(
  url: string,
  init: RequestInit,
  timeoutMs = 8000
): Promise<globalThis.Response> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, {
      ...init,
      redirect: 'error',
      signal: controller.signal,
    });
  } finally {
    clearTimeout(timer);
  }
}

const PRODUCTION_HTML_CSP = [
  "default-src 'self'",
  "base-uri 'self'",
  "object-src 'none'",
  "script-src 'self' https://apis.google.com https://accounts.google.com",
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "font-src 'self' data: https://fonts.gstatic.com",
  "img-src 'self' data: blob: https://res.cloudinary.com https://images.unsplash.com https://plus.unsplash.com https://*.googleusercontent.com",
  "connect-src 'self' https://*.googleapis.com https://*.firebaseio.com https://*.firebaseapp.com https://accounts.google.com https://formsubmit.co wss://*.firebaseio.com",
  "frame-src 'self' https://*.firebaseapp.com https://accounts.google.com",
  "form-action 'self' https://formsubmit.co",
  'upgrade-insecure-requests',
].join('; ');

async function startServer() {
  const app = express();
  const port = Number(process.env.PORT) || 3000;
  const isProd = process.env.NODE_ENV === 'production';
  const replayGuard = createBoundedDeduplicator(DEDUP_WINDOW_MS, MAX_DEDUP_ENTRIES);

  app.set('trust proxy', 1);
  app.disable('x-powered-by');

  // Defense-in-depth HTTP security headers (iframe-safe & Google Sign-In popup compatible)
  app.use((_req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    res.setHeader('X-DNS-Prefetch-Control', 'off');
    res.setHeader('X-Permitted-Cross-Domain-Policies', 'none');
    res.setHeader('Origin-Agent-Cluster', '?1');
    res.setHeader('Cross-Origin-Opener-Policy', 'same-origin-allow-popups');
    res.setHeader(
      'Permissions-Policy',
      'camera=(), microphone=(), geolocation=(), payment=(), usb=(), browsing-topics=()'
    );
    if (isProd) {
      res.setHeader(
        'Strict-Transport-Security',
        'max-age=31536000; includeSubDomains'
      );
      res.setHeader('Content-Security-Policy', PRODUCTION_HTML_CSP);
    }
    next();
  });

  // Strict API-specific security headers, payload bounds, and Same-Origin/CSRF guard
  app.use('/api', (req, res, next) => {
    res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, private');
    res.setHeader('Pragma', 'no-cache');
    res.setHeader('Expires', '0');
    res.setHeader('X-Frame-Options', 'DENY');
    res.setHeader('Cross-Origin-Resource-Policy', 'same-origin');
    res.setHeader(
      'Content-Security-Policy',
      "default-src 'none'; frame-ancestors 'none'; sandbox"
    );

    const contentLengthHeader = req.headers['content-length'];
    if (contentLengthHeader) {
      const contentLength = Number(contentLengthHeader);
      if (Number.isFinite(contentLength) && contentLength > MAX_JSON_BODY_BYTES) {
        return res.status(413).json({
          ok: false,
          error: 'Request payload exceeds maximum allowed size.',
        });
      }
    }

    if (STATE_CHANGING_METHODS.has(req.method) && !isAllowedApiOrigin(req)) {
      return res.status(403).json({
        ok: false,
        error: 'Cross-origin API request rejected.',
      });
    }

    return next();
  });

  const apiGeneralLimiter = createSlidingWindowRateLimiter({
    windowMs: 60_000,
    maxRequests: 60,
    message: 'Too many API requests. Please wait a moment and try again.',
  });

  const notifyStrictLimiter = createSlidingWindowRateLimiter({
    windowMs: 15 * 60_000,
    maxRequests: 5,
    message:
      'Too many consultation notification requests from this network. Please wait 15 minutes or contact us directly.',
  });

  app.use('/api', apiGeneralLimiter);
  app.use(express.json({ limit: '16kb', strict: true }));

  app.all('/api/health', (req, res) => {
    if (req.method !== 'GET' && req.method !== 'HEAD') {
      res.setHeader('Allow', 'GET, HEAD');
      return res.status(405).json({
        ok: false,
        error: 'Method not allowed.',
      });
    }
    return res.json({ status: 'ok', service: 'global-education-expert' });
  });

  app.all(
    '/api/consultations/notify',
    (req, res, next) => {
      if (req.method !== 'POST') {
        res.setHeader('Allow', 'POST');
        return res.status(405).json({
          ok: false,
          error: 'Method not allowed.',
        });
      }
      return next();
    },
    notifyStrictLimiter,
    async (req, res) => {
      try {
        if (!req.is('application/json')) {
          return res.status(415).json({
            ok: false,
            error: 'Content-Type must be application/json.',
          });
        }

        if (
          typeof req.body !== 'object' ||
          req.body === null ||
          Array.isArray(req.body) ||
          hasDangerousKeys(req.body)
        ) {
          return res.status(400).json({
            ok: false,
            error: 'Malformed request payload.',
          });
        }

        const rawBody = req.body as Record<string, unknown>;

        // Silent honeypot filter for automated bot submissions
        if (
          typeof rawBody.website === 'string' &&
          rawBody.website.trim().length > 0
        ) {
          return res.status(202).json({
            ok: true,
            emailSent: false,
            referenceId: 'FILTERED',
          });
        }

        const rawReferenceId = stripHeaderBreaks(
          String(rawBody.referenceId ?? '')
        );
        if (!FIRESTORE_ID_REGEX.test(rawReferenceId)) {
          return res.status(400).json({
            ok: false,
            error: 'Valid booking reference ID is required.',
          });
        }

        const sanitizedPayload = {
          fullName: sanitizeInput(String(rawBody.fullName ?? '')),
          email: sanitizeInput(String(rawBody.email ?? '')),
          phone: sanitizeInput(String(rawBody.phone ?? '')),
          destination: sanitizeInput(String(rawBody.destination ?? '')),
          degreeLevel: sanitizeInput(String(rawBody.degreeLevel ?? '')),
          preferredDateTime: sanitizeInput(
            String(rawBody.preferredDateTime ?? '')
          ),
          message: sanitizeInput(String(rawBody.message ?? '')),
        };

        const parsed = consultationSchema.safeParse(sanitizedPayload);
        if (!parsed.success) {
          return res.status(400).json({
            ok: false,
            error: 'Invalid consultation request details.',
            fieldErrors: parsed.error.flatten().fieldErrors,
          });
        }

        const booking = parsed.data;
        const referenceId = rawReferenceId;

        const refDigest = sha256Hex(`ref:${referenceId}`);
        const leadDigest = sha256Hex(
          `lead:${booking.email.toLowerCase()}|${booking.phone.replace(/\D/g, '')}|${booking.preferredDateTime}`
        );

        if (replayGuard.hasAny([refDigest, leadDigest])) {
          return res.status(409).json({
            ok: false,
            error: 'Duplicate consultation notification blocked within cooldown window.',
          });
        }
        replayGuard.markAll([refDigest, leadDigest]);

        const safeSubject = stripHeaderBreaks(
          `New Consultation Booking: ${booking.fullName} (${booking.destination})`
        ).slice(0, 180);
        const safeReplyTo = stripHeaderBreaks(booking.email).slice(0, 120);

        let emailSent = false;

        // Option A: Resend email relay (if configured)
        const resendKey = process.env.RESEND_API_KEY;
        const notifyEmail =
          process.env.CONSULTANCY_NOTIFY_EMAIL || 'info.globaleduexp@gmail.com';
        if (resendKey && notifyEmail) {
          try {
            const emailResponse = await fetchRelayWithTimeout(
              'https://api.resend.com/emails',
              {
                method: 'POST',
                headers: {
                  Authorization: `Bearer ${resendKey}`,
                  'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                  from: 'Global Education Expert <onboarding@resend.dev>',
                  to: [notifyEmail],
                  reply_to: safeReplyTo,
                  subject: safeSubject,
                  text: [
                    `Reference ID: ${referenceId}`,
                    `Student Name: ${booking.fullName}`,
                    `Email: ${booking.email}`,
                    `Phone / WhatsApp: ${booking.phone}`,
                    `Preferred Destination: ${booking.destination}`,
                    `Degree Level: ${booking.degreeLevel}`,
                    `Preferred Date & Time: ${booking.preferredDateTime}`,
                    `Message: ${booking.message || 'No additional message provided.'}`,
                  ].join('\n'),
                }),
              }
            );
            emailSent = emailResponse.ok;
          } catch {
            // Non-blocking fallback to secondary relay
          }
        }

        // Option B: Formspree relay (SSRF-safe HTTPS validated)
        const formspreeEndpoint = process.env.FORMSPREE_ENDPOINT;
        if (!emailSent && isSafeHttpsUrl(formspreeEndpoint)) {
          try {
            const fsResponse = await fetchRelayWithTimeout(formspreeEndpoint, {
              method: 'POST',
              headers: {
                Accept: 'application/json',
                'Content-Type': 'application/json',
              },
              body: JSON.stringify({
                referenceId,
                ...booking,
              }),
            });
            emailSent = fsResponse.ok;
          } catch {
            // Non-blocking fallback
          }
        }

        // Option C: FormSubmit AJAX relay bound to notifyEmail
        if (!emailSent && notifyEmail) {
          try {
            const originUrl = isSafeHttpsUrl(process.env.APP_URL)
              ? process.env.APP_URL
              : 'https://www.globaleduexp.com';
            const formSubmitRes = await fetchRelayWithTimeout(
              `https://formsubmit.co/ajax/${encodeURIComponent(notifyEmail)}`,
              {
                method: 'POST',
                headers: {
                  Accept: 'application/json',
                  'Content-Type': 'application/json',
                  Origin: originUrl,
                  Referer: originUrl,
                },
                body: JSON.stringify({
                  _subject: safeSubject,
                  _replyto: safeReplyTo,
                  referenceId,
                  fullName: booking.fullName,
                  email: booking.email,
                  phone: booking.phone,
                  destination: booking.destination,
                  degreeLevel: booking.degreeLevel,
                  preferredDateTime: booking.preferredDateTime,
                  message: booking.message || 'No additional message provided.',
                }),
              }
            );
            emailSent = formSubmitRes.ok;
          } catch {
            // Ignore relay errors; Firestore booking is already persisted.
          }
        }

        return res.json({
          ok: true,
          emailSent,
          referenceId,
        });
      } catch (error) {
        console.error(
          'Consultation notification relay error:',
          error instanceof Error ? error.message : 'Unexpected failure'
        );
        return res.status(500).json({
          ok: false,
          error: 'Unable to process notification relay.',
        });
      }
    }
  );

  // Explicit 404 for unknown API paths (before SPA fallback)
  app.use('/api', (_req, res) => {
    return res.status(404).json({
      ok: false,
      error: 'API endpoint not found.',
    });
  });

  if (!isProd) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir, { dotfiles: 'ignore' }));
    app.get('*', (_req, res) => {
      const indexFile = path.join(distDir, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build output not found.');
      }
    });
  }

  // Centralized error handler — never leaks stack traces, request payloads, or raw internals
  app.use((err: unknown, _req: Request, res: Response, _next: NextFunction) => {
    if (
      err instanceof SyntaxError &&
      'status' in err &&
      (err as { status?: number }).status === 400
    ) {
      return res.status(400).json({
        ok: false,
        error: 'Invalid JSON request body.',
      });
    }
    if (
      typeof err === 'object' &&
      err !== null &&
      'type' in err &&
      (err as { type?: string }).type === 'entity.too.large'
    ) {
      return res.status(413).json({
        ok: false,
        error: 'Request payload exceeds maximum allowed size.',
      });
    }
    console.error(
      'Unhandled server error:',
      err instanceof Error ? err.message : 'Unexpected failure'
    );
    return res.status(500).json({
      ok: false,
      error: 'Internal server error.',
    });
  });

  app.listen(port, '0.0.0.0', () => {
    console.log(`Global Education Expert server listening on http://0.0.0.0:${port}`);
  });
}

startServer().catch((err) => {
  console.error(
    'Failed to start server:',
    err instanceof Error ? err.message : 'Startup failure'
  );
  process.exit(1);
});
