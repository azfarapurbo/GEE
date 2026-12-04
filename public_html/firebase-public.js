/* Global Education Expert — Public Static Website Firebase Connector */
import { initializeApp } from 'https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js';
import {
  addDoc,
  collection,
  doc,
  getDocFromServer,
  getDocs,
  getFirestore,
  orderBy,
  query,
  serverTimestamp,
  where,
} from 'https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js';

const FIREBASE_CONFIG = {
  apiKey: 'AIzaSyABolTGfIAgw2N7J6LzpdpTEASEdtUQBL4',
  authDomain: 'gen-lang-client-0505579899.firebaseapp.com',
  projectId: 'gen-lang-client-0505579899',
  storageBucket: 'gen-lang-client-0505579899.firebasestorage.app',
  messagingSenderId: '537736797526',
  appId: '1:537736797526:web:7bbf7f691ce412fb6c4af7',
};
const FIRESTORE_DATABASE_ID = 'ai-studio-ed2d83f5-3e28-4c70-bcc7-6472c041b098';

const app = initializeApp(FIREBASE_CONFIG);
const db = getFirestore(app, FIRESTORE_DATABASE_ID);

const CONTROL_BIDI_REGEX =
  /[\u0000-\u001F\u007F\u200B-\u200F\u202A-\u202E\u2066-\u2069]/g;
const SCRIPT_REGEX =
  /(?:<\s*\/?\s*script|javascript\s*:|vbscript\s*:|data\s*:\s*text\/html|on(?:error|load|click|mouseover|focus)\s*=)/i;

function sanitize(val) {
  return String(val ?? '')
    .replace(CONTROL_BIDI_REGEX, ' ')
    .replace(/[<>]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function escapeHtml(val) {
  return String(val ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function safeHref(val) {
  const s = String(val ?? '').trim();
  if (!s || SCRIPT_REGEX.test(s) || /[<>"]/.test(s)) return './contact.html';
  if (/^(?:\.\/[^\s<>"]+|https:\/\/[^\s<>"]+|#[a-zA-Z0-9_-]+)$/.test(s)) {
    return s;
  }
  return './contact.html';
}

async function testConnection() {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.error('Please check your Firebase configuration.');
    }
  }
}

testConnection();

async function submitConsultation(data) {
  const payload = {
    fullName: sanitize(data.fullName).slice(0, 100),
    email: sanitize(data.email).slice(0, 120),
    phone: sanitize(data.phone).slice(0, 30),
    destination: data.destination,
    degreeLevel: data.degreeLevel,
    preferredDateTime: sanitize(data.preferredDateTime).slice(0, 80),
    message: sanitize(data.message).slice(0, 1500),
    status: 'pending',
    adminNotes: '',
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };
  const docRef = await addDoc(collection(db, 'consultations'), payload);
  return docRef.id;
}

async function submitPartnerInquiry(data) {
  const payload = {
    organizationName: sanitize(data.organizationName).slice(0, 120),
    contactName: sanitize(data.contactName).slice(0, 100),
    email: sanitize(data.email).slice(0, 120),
    phone: sanitize(data.phone).slice(0, 30),
    country: sanitize(data.country).slice(0, 80),
    partnerType: data.partnerType,
    estimatedAnnualStudents: sanitize(data.estimatedAnnualStudents).slice(0, 40),
    message: sanitize(data.message).slice(0, 1500),
    status: 'new',
    adminNotes: '',
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };
  const docRef = await addDoc(collection(db, 'partnerInquiries'), payload);
  return docRef.id;
}

async function hydratePublicCms() {
  const bannerWrap = document.getElementById('cms-live-announcements');
  const bannerList = document.getElementById('cms-announcements-list');
  if (bannerWrap && bannerList) {
    try {
      const q = query(
        collection(db, 'cmsAnnouncements'),
        where('active', '==', true)
      );
      const snap = await getDocs(q);
      const items = snap.docs
        .map((d) => ({ id: d.id, ...d.data() }))
        .sort((a, b) => {
          const ta = a.createdAt?.toMillis?.() ?? 0;
          const tb = b.createdAt?.toMillis?.() ?? 0;
          return tb - ta;
        });
      if (items.length > 0) {
        bannerList.innerHTML = items
          .slice(0, 3)
          .map((item) => {
            const accent =
              item.tone === 'amber'
                ? 'var(--amber)'
                : item.tone === 'indigo'
                  ? '#818CF8'
                  : 'var(--cyan)';
            return (
              '<article class="glass-card p-5" style="border-color: rgba(34,211,238,0.28);">' +
              '<div class="flex-between" style="gap:0.5rem;">' +
              '<span class="font-mono text-xs font-semibold" style="color:' +
              accent +
              ';">' +
              escapeHtml(item.badgeLabel) +
              '</span></div>' +
              '<h3 class="font-display font-bold text-white mt-2" style="font-size:1.05rem;">' +
              escapeHtml(item.title) +
              '</h3>' +
              '<p class="text-sm text-secondary mt-2">' +
              escapeHtml(item.message) +
              '</p>' +
              '<a href="' +
              escapeHtml(safeHref(item.ctaUrl)) +
              '" class="text-link-cyan text-xs mt-4">' +
              escapeHtml(item.ctaText) +
              ' &rarr;</a></article>'
            );
          })
          .join('');
        bannerWrap.hidden = false;
      }
    } catch {
      // Keep clean fallback state silently
    }
  }

  const progWrap = document.getElementById('cms-live-programs');
  const progList = document.getElementById('cms-programs-list');
  if (progWrap && progList) {
    try {
      const q = query(
        collection(db, 'cmsPrograms'),
        where('published', '==', true)
      );
      const snap = await getDocs(q);
      const items = snap.docs
        .map((d) => ({ id: d.id, ...d.data() }))
        .sort((a, b) => (Number(a.sortOrder) || 0) - (Number(b.sortOrder) || 0));
      if (items.length > 0) {
        progList.innerHTML = items
          .slice(0, 6)
          .map(
            (p) =>
              '<article class="glass-card p-5">' +
              '<div class="flex-between" style="gap:0.5rem;">' +
              '<span class="kicker">' +
              escapeHtml(p.country) +
              ' · ' +
              escapeHtml(p.category) +
              '</span>' +
              '<span class="font-mono text-xs text-amber">' +
              escapeHtml(p.programLevel) +
              '</span></div>' +
              '<h3 class="font-display font-bold text-white mt-2" style="font-size:1.05rem;">' +
              escapeHtml(p.title) +
              '</h3>' +
              (p.highlightMetric
                ? '<p class="text-xs font-semibold text-cyan mt-1">' +
                  escapeHtml(p.highlightMetric) +
                  '</p>'
                : '') +
              '<p class="text-sm text-secondary mt-2">' +
              escapeHtml(p.summary) +
              '</p>' +
              '<a href="' +
              escapeHtml(safeHref(p.ctaUrl || './contact.html')) +
              '" class="text-link-cyan text-xs mt-4">Explore Pathway &rarr;</a></article>'
          )
          .join('');
        progWrap.hidden = false;
      }
    } catch {
      // Ignore offline/index issues gracefully
    }
  }
}

function initPartnerInquiryForm() {
  const form = document.getElementById('partner-inquiry-form');
  if (!form) return;
  const errBox = document.getElementById('partner-form-error');
  const okBox = document.getElementById('partner-form-success');
  const refSpan = document.getElementById('partner-ref-id');
  const submitBtn = document.getElementById('partner-submit-btn');

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (errBox) {
      errBox.hidden = true;
      errBox.textContent = '';
    }

    const hp = document.getElementById('partner-website-hp');
    if (hp && hp.value.trim()) return;

    const org = sanitize(document.getElementById('p-org')?.value || '');
    const contact = sanitize(document.getElementById('p-contact')?.value || '');
    const email = sanitize(document.getElementById('p-email')?.value || '');
    const phone = sanitize(document.getElementById('p-phone')?.value || '');
    const country = sanitize(document.getElementById('p-country')?.value || '');
    const partnerType = document.getElementById('p-type')?.value || 'Sub-Agent';
    const volume = sanitize(document.getElementById('p-volume')?.value || '');
    const msg = sanitize(document.getElementById('p-message')?.value || '');

    const showErr = (text) => {
      if (errBox) {
        errBox.textContent = text;
        errBox.hidden = false;
      }
    };

    if (org.length < 2 || contact.length < 2 || country.length < 2) {
      showErr('Please provide organization name, contact name, and country.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      showErr('Please enter a valid business email address.');
      return;
    }
    if (!/^\+?[0-9\s\-()]{7,30}$/.test(phone)) {
      showErr('Please provide a valid phone or WhatsApp number.');
      return;
    }
    if (volume.length < 1) {
      showErr('Please specify estimated annual student volume.');
      return;
    }
    if (SCRIPT_REGEX.test(org) || SCRIPT_REGEX.test(contact) || SCRIPT_REGEX.test(msg)) {
      showErr('Invalid markup characters detected.');
      return;
    }

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = 'Submitting Application...';
    }
    try {
      const id = await submitPartnerInquiry({
        organizationName: org,
        contactName: contact,
        email,
        phone,
        country,
        partnerType,
        estimatedAnnualStudents: volume,
        message: msg,
      });
      form.reset();
      form.hidden = true;
      if (refSpan) refSpan.textContent = id;
      if (okBox) okBox.hidden = false;
    } catch {
      showErr('Could not submit partner application right now. Please try again.');
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = 'Submit Partner Inquiry';
      }
    }
  });
}

window.GEX_FIREBASE_PUBLIC = {
  submitConsultation,
  submitPartnerInquiry,
};

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    void hydratePublicCms();
    initPartnerInquiryForm();
  });
} else {
  void hydratePublicCms();
  initPartnerInquiryForm();
}
