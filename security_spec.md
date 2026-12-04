# Security Specification: Global Education Expert

## 1. Data & Backend Invariants
1. **Default-Deny Baseline**: All Firestore paths not explicitly matched are denied read and write access. Unmatched Express `/api/*` routes return explicit `404` JSON errors, and wrong HTTP methods on `/api/health` (`GET, HEAD`) or `/api/consultations/notify` (`POST`) return explicit `405 Method Not Allowed` with `Allow` headers.
2. **PII Isolation (Consultations, Students & Internal Notes)**:
   - Consultation bookings (`/consultations/{consultationId}`) contain prospective student PII; public visitors may ONLY `create` a booking, while `get`, `list`, `update`, and `delete` require `isAdmin()`.
   - B2B Partner & Sub-Agent inquiries (`/partnerInquiries/{inquiryId}`) allow public `create` with locked initial state (`status == 'new'`, `adminNotes == ''`, server timestamps); ONLY `isAdmin()` may `get`, `list`, `update` (`status`, `adminNotes`), or `delete`.
   - Dynamic CMS collections (`/cmsPrograms`, `/cmsAnnouncements`, `/mediaResources`) enforce strictly read-only public access ONLY where `published == true` / `active == true`, validate safe `https://` or relative `./` URLs via `isSafeUrlOrPath()`, enforce `updatedBy == request.auth.token.email`, and restrict all writes/deletes to `isAdmin()`.
   - Student portal profiles (`/students/{studentId}`) are strictly private: ONLY the owning verified student (`isVerifiedUser() && request.auth.uid == studentId`) or `isAdmin()` may `get` a student profile, and ONLY `isAdmin()` may `list` `/students`.
   - Internal counselor notes (`/studentNotes/{studentId}`) are strictly isolated in a separate admin-only collection: ONLY `isAdmin()` may `get`, `list`, `create`, `update`, or `delete`. Students have zero read or write access to internal notes.
   - Connection probe (`/test/connection`) allows ONLY `get` (`allow list, create, update, delete: if false`).
3. **Immutable Creation & No Self-Assigned Roles**:
   - On `/students/{studentId}` creation, `request.auth.uid` must equal `studentId`, email must be verified (`isVerifiedUser()`), `email.lower()` must match `request.auth.token.email.lower()`, `role` must equal `'student'`, `applicationStage` must equal `'Profile Submitted'`, all document statuses must start at `'missing'` with empty filenames, `assignedCounselor` must equal `'Senior Counselor · Chittagong & Dhaka Desk'`, and `createdAt == request.time && updatedAt == request.time`.
   - The `/admins/{adminId}` collection blocks `list` (`allow list: if false`) to prevent admin enumeration and remains locked against client writes (`allow create, update, delete: if false`).
4. **Tiered Identity Update Containment**:
   - **Consultations (`/consultations/{consultationId}`)** updates by verified admins may ONLY modify `status`, `adminNotes`, and `updatedAt`; student contact details (`fullName`, `email`, `phone`, `destination`, `degreeLevel`, `preferredDateTime`, `message`) and `createdAt` remain strictly immutable.
   - **Students (Tier 2)** on `/students/{studentId}` may ONLY update contact/academic preferences (`fullName`, `phone`, `preferredDestination`, `academicLevel`, `updatedAt`) OR upload document metadata (`passportStatus` `'uploaded'` + `passportFileName`, etc. — never setting status directly to `'verified'`), while `uid`, `role`, `email`, `applicationStage`, `assignedCounselor`, and `createdAt` remain immutable.
   - **Admins (Tier 1)** on `/students/{studentId}` may update `applicationStage`, document verification statuses/filenames, `assignedCounselor`, and `updatedAt`, while `uid`, `role`, `email`, and `createdAt` remain immutable.
5. **Strict Schema, Markup Rejection & Size Boundaries**:
   - Every field is type-checked, enum-checked (`degreeLevel` strictly aligned to `['Diploma', 'Foundation', 'Undergraduate', 'Masters']`), length-bounded, markup-and-script-rejected (`<`, `>`, `javascript:`, `vbscript:`, `data:text/html` in Firestore `hasNoMarkup`; bidirectional/zero-width Unicode stripping + event-handler regex in `src/lib/validation.ts`), date-time regex verified (`preferredDateTime`), and restricted via `keys().hasAll(...)` and `keys().hasOnly(...)` to block shadow fields.
6. **Backend API, CSRF, Anti-Replay & SSRF Hardening (`server.ts`)**:
   - Express relies on `trust proxy = 1` (`req.ip`) rather than spoofable `X-Forwarded-For` headers for sliding-window rate limiting (`60 req/min` general `/api`, `5 req/15min` strict notify relay).
   - State-changing `/api/*` requests verify Same-Origin / allowlisted `Origin` & `Referer` headers and reject untrusted cross-site requests with `403`.
   - JSON parser is capped at `16kb` (`Content-Length` pre-checked with `413`) and recursive key inspection blocks `__proto__`, `constructor`, and `prototype` prototype-pollution payloads (`400`).
   - `/api/consultations/notify` requires a valid Firestore booking `referenceId` (`FIRESTORE_ID_REGEX`) and enforces a bounded 15-minute SHA-256 deduplication cache (`referenceId` + normalized lead contact) returning `409` on replay floods.
   - Outbound webhook URLs (`FORMSPREE_ENDPOINT`, `APP_URL`) reject localhost, loopback, RFC-1918 private IPs, link-local ranges, embedded credentials, and redirects (`redirect: 'error'`).
   - Production builds disable source maps (`sourcemap: false`), serve strict HTML CSP + HSTS, and lock `/api/*` with `Content-Security-Policy: default-src 'none'; frame-ancestors 'none'; sandbox`, `X-Frame-Options: DENY`, and `Cross-Origin-Resource-Policy: same-origin`.

## 2. Adversarial "Dirty Dozen" Payloads (Expected: PERMISSION_DENIED / HTTP 4xx)
1. **Unauthenticated List Scrape on `/consultations` or `/students`**: Unauthenticated `list` -> DENIED.
2. **Cross-Student PII Read**: Authenticated Student A attempts `get` on `/students/{studentB_uid}` -> DENIED.
3. **Student Reading Internal Counselor Notes**: Authenticated Student A attempts `get` on `/studentNotes/{studentA_uid}` -> DENIED.
4. **Privilege Escalation on Student Signup**: Student attempts `create` on `/students/{uid}` with `role: 'admin'` -> DENIED.
5. **Stage Bypass on Student Signup or Update**: Student attempts to set `applicationStage: 'Visa Approved'` -> DENIED.
6. **Self-Verification of Documents**: Student attempts to update `passportStatus: 'verified'` -> DENIED (students may only set `'uploaded'`).
7. **Shadow Field Injection / Prototype Pollution**: `create` or `update` includes `{ isAdmin: true }` -> DENIED; API JSON containing `__proto__`/`constructor` -> HTTP `400`.
8. **Client-Spoofed Timestamp**: `create` or `update` supplies custom `createdAt`/`updatedAt` not equal to `request.time` -> DENIED.
9. **Immutable Identity Tampering**: Student or Admin attempts to alter `uid`, `role`, or `createdAt` on update -> DENIED.
10. **Invalid Enum / Markup / Script URI / Oversized Payload**: Legacy or arbitrary `degreeLevel` or `javascript:`/`<script>` in fields or oversized body -> DENIED / HTTP `400`/`413`.
11. **Cross-Site / Replay Flood on `/api/consultations/notify`**: Cross-origin `POST` (`403`) or replayed `referenceId`/lead within 15 min (`409`) -> REJECTED.
12. **Self-Promotion in `/admins`**: Authenticated user attempts `create` on `/admins/{uid}` -> DENIED (`allow create, update, delete: if false`).
