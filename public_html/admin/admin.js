/* Global Education Expert — Admin Portal Auth Guard, Security Layer & Firestore CRUD */
import { initializeApp } from 'https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js';
import {
  browserSessionPersistence,
  getAuth,
  GoogleAuthProvider,
  onAuthStateChanged,
  sendEmailVerification,
  sendPasswordResetEmail,
  setPersistence,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
} from 'https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js';
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocFromServer,
  getFirestore,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  updateDoc,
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

const AUTHORIZED_ADMIN_EMAILS = new Set([
  'azfar.mazumder@gmail.com',
  'info.globaleduexp@gmail.com',
]);

const OperationType = {
  CREATE: 'create',
  UPDATE: 'update',
  DELETE: 'delete',
  LIST: 'list',
  GET: 'get',
  WRITE: 'write',
};

const CONSULTATION_STATUS_LIST = [
  'New',
  'pending',
  'Contacted',
  'scheduled',
  'Application Submitted',
  'completed',
  'Visa Approved',
  'archived',
];

const CONSULTATION_STATUS_LABELS = {
  New: 'New',
  pending: 'Pending Review',
  Contacted: 'Contacted',
  scheduled: 'Scheduled',
  'Application Submitted': 'Application Submitted',
  completed: 'Completed',
  'Visa Approved': 'Visa Approved',
  archived: 'Archived',
};

const PARTNER_STATUS_LIST = ['new', 'reviewing', 'approved', 'declined'];
const PARTNER_STATUS_LABELS = {
  new: 'New Request',
  reviewing: 'Under Review',
  approved: 'Approved Partner',
  declined: 'Declined',
};

const app = initializeApp(FIREBASE_CONFIG);
const auth = getAuth(app);
const db = getFirestore(app, FIRESTORE_DATABASE_ID);
const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: 'select_account' });

// Security: enforce session-scoped auth persistence so tokens clear on browser close
setPersistence(auth, browserSessionPersistence).catch(() => {});

/* =========================================================
   SECURITY & SANITIZATION HELPERS
   ========================================================= */
const CONTROL_BIDI_REGEX =
  /[\u0000-\u001F\u007F\u200B-\u200F\u202A-\u202E\u2066-\u2069]/g;
const SCRIPT_PATTERN_REGEX =
  /(?:<\s*\/?\s*script|javascript\s*:|vbscript\s*:|data\s*:\s*text\/html|on(?:error|load|click|mouseover|focus)\s*=)/i;

function sanitizeInput(val) {
  return String(val ?? '')
    .replace(CONTROL_BIDI_REGEX, ' ')
    .replace(/[<>]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function hasUnsafeScript(val) {
  return SCRIPT_PATTERN_REGEX.test(String(val ?? ''));
}

function escapeHtml(val) {
  return String(val ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function isSafeUrlOrPath(val) {
  const s = String(val ?? '').trim();
  if (s === '') return true;
  if (s.length > 400 || hasUnsafeScript(s) || /[<>"]/.test(s)) return false;
  return /^(?:\.\/[^\s<>"]+|https:\/\/[^\s<>"]+|#[a-zA-Z0-9_-]+)$/.test(s);
}

function toSafePublicHref(val) {
  const s = String(val ?? '').trim();
  if (!isSafeUrlOrPath(s) || s === '') return '#';
  if (s.startsWith('./')) {
    return '../' + s.slice(2);
  }
  return s;
}

function sanitizeCsvCell(value) {
  const raw = String(value ?? '')
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F\u200B-\u200F\u202A-\u202E\u2066-\u2069]/g, '')
    .replace(/\r?\n/g, ' ');
  const neutralized = /^[=+\-@\t\r]/.test(raw.trimStart()) ? "'" + raw : raw;
  return '"' + neutralized.replace(/"/g, '""') + '"';
}

function formatDateValue(ts) {
  if (!ts) return 'Pending';
  const d = typeof ts.toDate === 'function' ? ts.toDate() : new Date(ts);
  if (Number.isNaN(d.getTime())) return 'Pending';
  return d.toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

function getStatusDotClass(status) {
  switch (status) {
    case 'pending':
    case 'New':
    case 'new':
    case 'reviewing':
      return 'status-dot--amber';
    case 'scheduled':
    case 'Contacted':
    case 'Application Submitted':
      return 'status-dot--cyan';
    case 'completed':
    case 'Visa Approved':
    case 'approved':
      return 'status-dot--emerald';
    case 'declined':
      return 'status-dot--red';
    default:
      return 'status-dot--muted';
  }
}

/* =========================================================
   FIRESTORE CONNECTION CHECK & ERROR HANDLER
   ========================================================= */
function handleFirestoreError(error, operationType, path) {
  const errInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser ? auth.currentUser.uid : null,
      email: auth.currentUser ? auth.currentUser.email : null,
      emailVerified: auth.currentUser ? auth.currentUser.emailVerified : null,
      isAnonymous: auth.currentUser ? auth.currentUser.isAnonymous : null,
      tenantId: auth.currentUser ? auth.currentUser.tenantId : null,
      providerInfo:
        auth.currentUser && Array.isArray(auth.currentUser.providerData)
          ? auth.currentUser.providerData.map((p) => ({
              providerId: p.providerId,
              email: p.email,
            }))
          : [],
    },
    operationType,
    path,
  };
  console.error('Firestore Error:', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

async function testConnection() {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
  } catch (error) {
    if (
      error instanceof Error &&
      error.message.includes('the client is offline')
    ) {
      console.error('Please check your Firebase configuration.');
    }
  }
}

testConnection();

async function verifyAdminAccess(user) {
  if (!user || !user.emailVerified || !user.email) {
    return false;
  }
  if (AUTHORIZED_ADMIN_EMAILS.has(user.email.trim().toLowerCase())) {
    return true;
  }
  try {
    const snap = await getDoc(doc(db, 'admins', user.uid));
    return snap.exists();
  } catch {
    return false;
  }
}

/* =========================================================
   LOGIN PAGE CONTROLLER
   ========================================================= */
function initLoginPage() {
  const formEl = document.getElementById('admin-login-form');
  const emailEl = document.getElementById('admin-email');
  const passwordEl = document.getElementById('admin-password');
  const togglePwBtn = document.getElementById('toggle-password-btn');
  const emailSubmitBtn = document.getElementById('email-signin-btn');
  const googleBtn = document.getElementById('google-signin-btn');
  const forgotBtn = document.getElementById('forgot-password-btn');
  const alertEl = document.getElementById('login-alert');
  const verifyBox = document.getElementById('verify-email-box');
  const verifyDesc = document.getElementById('verify-email-desc');
  const resendVerifyBtn = document.getElementById('resend-verification-btn');
  const recheckVerifyBtn = document.getElementById('verify-recheck-btn');
  const verifySignoutBtn = document.getElementById('verify-signout-btn');

  const LOCKOUT_KEY = 'gex_admin_login_guard_v1';
  const MAX_ATTEMPTS = 5;
  const LOCKOUT_MS = 120000; // 2 minute cooldown after 5 failures

  function setAlert(msg, kind = 'error') {
    if (!alertEl) return;
    if (!msg) {
      alertEl.hidden = true;
      alertEl.textContent = '';
      return;
    }
    alertEl.className =
      'admin-alert ' +
      (kind === 'success'
        ? 'admin-alert-success'
        : kind === 'amber'
          ? 'admin-alert-amber'
          : 'admin-alert-error');
    alertEl.textContent = msg;
    alertEl.hidden = false;
  }

  function readGuardState() {
    try {
      const raw = window.localStorage.getItem(LOCKOUT_KEY);
      if (!raw) return { failures: 0, lockedUntil: 0 };
      const parsed = JSON.parse(raw);
      return {
        failures: Number(parsed.failures) || 0,
        lockedUntil: Number(parsed.lockedUntil) || 0,
      };
    } catch {
      return { failures: 0, lockedUntil: 0 };
    }
  }

  function writeGuardState(state) {
    try {
      window.localStorage.setItem(LOCKOUT_KEY, JSON.stringify(state));
    } catch {
      // Ignore private browsing quota errors
    }
  }

  function getRemainingLockSeconds() {
    const st = readGuardState();
    if (!st.lockedUntil || Date.now() >= st.lockedUntil) return 0;
    return Math.ceil((st.lockedUntil - Date.now()) / 1000);
  }

  function recordFailedAttempt() {
    const st = readGuardState();
    const nextFailures = st.failures + 1;
    const lockedUntil =
      nextFailures >= MAX_ATTEMPTS ? Date.now() + LOCKOUT_MS : 0;
    writeGuardState({
      failures: nextFailures >= MAX_ATTEMPTS ? 0 : nextFailures,
      lockedUntil,
    });
  }

  function resetGuardState() {
    writeGuardState({ failures: 0, lockedUntil: 0 });
  }

  const params = new URLSearchParams(window.location.search);
  if (params.get('reason') === 'timeout') {
    setAlert(
      'Your admin session timed out due to 30 minutes of inactivity. Please sign in again.',
      'amber'
    );
  } else if (params.get('reason') === 'unauthorized') {
    setAlert(
      'Access denied. Only verified Global Education Expert administrators can access the dashboard.',
      'error'
    );
  }

  if (togglePwBtn && passwordEl) {
    togglePwBtn.addEventListener('click', () => {
      const isPw = passwordEl.type === 'password';
      passwordEl.type = isPw ? 'text' : 'password';
      togglePwBtn.setAttribute(
        'aria-label',
        isPw ? 'Hide password' : 'Show password'
      );
    });
  }

  onAuthStateChanged(auth, async (user) => {
    if (!user) {
      if (verifyBox) verifyBox.hidden = true;
      if (formEl) formEl.hidden = false;
      return;
    }

    if (!user.emailVerified) {
      if (formEl) formEl.hidden = true;
      if (verifyBox) verifyBox.hidden = false;
      if (verifyDesc) {
        verifyDesc.textContent =
          'Signed in as ' +
          (user.email || 'user') +
          '. Security rules enforce verified emails before granting admin database access.';
      }
      return;
    }

    const ok = await verifyAdminAccess(user);
    if (ok) {
      resetGuardState();
      window.location.replace('./dashboard.html');
    } else {
      await signOut(auth).catch(() => {});
      setAlert(
        'Account ' +
          (user.email || '') +
          ' is not on the authorized administrator list.',
        'error'
      );
    }
  });

  if (formEl) {
    formEl.addEventListener('submit', async (e) => {
      e.preventDefault();
      setAlert('');

      const waitSecs = getRemainingLockSeconds();
      if (waitSecs > 0) {
        setAlert(
          'Too many failed attempts. Login temporarily locked for ' +
            waitSecs +
            's.',
          'amber'
        );
        return;
      }

      const email = sanitizeInput(emailEl ? emailEl.value : '').toLowerCase();
      const pw = passwordEl ? passwordEl.value : '';
      if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        setAlert('Enter a valid administrator email address.');
        return;
      }
      if (!pw || pw.length < 6) {
        setAlert('Enter your administrator password (minimum 6 characters).');
        return;
      }

      if (emailSubmitBtn) {
        emailSubmitBtn.disabled = true;
        emailSubmitBtn.textContent = 'Signing in...';
      }

      try {
        await signInWithEmailAndPassword(auth, email, pw);
      } catch (err) {
        const code = err && err.code ? String(err.code) : '';
        recordFailedAttempt();
        if (code === 'auth/too-many-requests') {
          setAlert(
            'Firebase temporarily blocked sign-in requests due to repeated failures. Wait a moment or use password reset.'
          );
        } else if (
          code === 'auth/invalid-credential' ||
          code === 'auth/wrong-password' ||
          code === 'auth/user-not-found'
        ) {
          setAlert('Invalid administrator email or password.');
        } else if (code === 'auth/operation-not-allowed') {
          setAlert(
            'Email/Password sign-in is not yet enabled in Firebase Console → Authentication → Sign-in method. You can use Google Sign-In below meanwhile.'
          );
        } else {
          setAlert('Unable to sign in cleanly. Please check credentials.');
        }
      } finally {
        if (emailSubmitBtn) {
          emailSubmitBtn.disabled = false;
          emailSubmitBtn.textContent = 'Sign In to Admin Portal';
        }
      }
    });
  }

  if (forgotBtn) {
    forgotBtn.addEventListener('click', async () => {
      const email = sanitizeInput(emailEl ? emailEl.value : '').toLowerCase();
      if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        setAlert('Enter your administrator email address first to send a reset link.', 'amber');
        return;
      }
      try {
        await sendPasswordResetEmail(auth, email);
        setAlert(
          'If an Email/Password account exists for ' +
            email +
            ', a reset link has been dispatched.',
          'success'
        );
      } catch {
        setAlert('Could not dispatch password reset email right now.');
      }
    });
  }

  if (googleBtn) {
    googleBtn.addEventListener('click', async () => {
      setAlert('');
      googleBtn.disabled = true;
      try {
        await signInWithPopup(auth, googleProvider);
      } catch (err) {
        const code = err && err.code ? String(err.code) : '';
        if (code === 'auth/unauthorized-domain') {
          setAlert(
            'Add this domain under Firebase Console → Authentication → Settings → Authorized domains.'
          );
        } else if (code === 'auth/popup-closed-by-user') {
          setAlert('Google sign-in popup closed before completion.', 'amber');
        } else {
          setAlert('Unable to complete Google sign-in right now.');
        }
      } finally {
        googleBtn.disabled = false;
      }
    });
  }

  if (resendVerifyBtn) {
    resendVerifyBtn.addEventListener('click', async () => {
      if (!auth.currentUser) return;
      try {
        await sendEmailVerification(auth.currentUser);
        setAlert('Verification email dispatched. Check your inbox and reload.', 'success');
      } catch {
        setAlert('Verification email was recently sent or rate-limited.');
      }
    });
  }

  if (recheckVerifyBtn) {
    recheckVerifyBtn.addEventListener('click', async () => {
      if (!auth.currentUser) return;
      await auth.currentUser.reload();
      if (auth.currentUser.emailVerified) {
        window.location.replace('./dashboard.html');
      } else {
        setAlert('Email address is still unverified. Click the link in your inbox first.', 'amber');
      }
    });
  }

  if (verifySignoutBtn) {
    verifySignoutBtn.addEventListener('click', () => {
      signOut(auth).catch(() => {});
    });
  }
}

/* =========================================================
   ADMIN DASHBOARD CONTROLLER
   ========================================================= */
function initDashboardPage() {
  const authGateEl = document.getElementById('auth-gate-screen');
  const authGateMsgEl = document.getElementById('auth-gate-message');
  const appEl = document.getElementById('admin-app');

  const sidebarEl = document.getElementById('admin-sidebar');
  const sidebarBackdrop = document.getElementById('sidebar-backdrop');
  const mobileMenuTrigger = document.getElementById('mobile-menu-trigger');
  const sidebarCloseBtn = document.getElementById('sidebar-mobile-close');
  const desktopCollapseBtn = document.getElementById('desktop-collapse-btn');

  const topbarTitleEl = document.getElementById('topbar-view-title');
  const userEmailEl = document.getElementById('admin-user-email');
  const signoutBtn = document.getElementById('signout-btn');
  const sessionTimerEl = document.getElementById('session-timer-readout');
  const quickAddBtn = document.getElementById('quick-add-btn');

  const globalFeedbackEl = document.getElementById('global-feedback');
  const globalErrorEl = document.getElementById('global-error');

  // KPI elements
  const kpiTotalInquiriesEl = document.getElementById('kpi-total-inquiries');
  const kpiPendingInquiriesEl = document.getElementById('kpi-pending-inquiries');
  const kpiCmsPublishedEl = document.getElementById('kpi-cms-published');
  const kpiPartnerInquiriesEl = document.getElementById('kpi-partner-inquiries');

  const navCountInquiriesEl = document.getElementById('nav-count-inquiries');
  const navCountCmsEl = document.getElementById('nav-count-cms');
  const navCountPartnersEl = document.getElementById('nav-count-partners');
  const navCountMediaEl = document.getElementById('nav-count-media');

  // View sections
  const viewSections = Array.from(
    document.querySelectorAll('[data-view-section]')
  );
  const overviewRecentInquiriesEl = document.getElementById(
    'overview-recent-inquiries'
  );
  const overviewRecentPartnersEl = document.getElementById(
    'overview-recent-partners'
  );

  // Inquiries CRM DOM
  const inquiryFiltersEl = document.getElementById('inquiries-status-filters');
  const inquirySearchEl = document.getElementById('inquiries-search-input');
  const inquiryTableWrapEl = document.getElementById('inquiries-table-container');
  const inquiryInspectorEl = document.getElementById('inquiry-inspector');
  const exportInquiriesBtn = document.getElementById('export-inquiries-csv-btn');

  // CMS DOM
  const cmsSubtabsEl = document.getElementById('cms-subtabs');
  const cmsSearchEl = document.getElementById('cms-search-input');
  const cmsListEl = document.getElementById('cms-list-container');
  const addProgramBtn = document.getElementById('add-program-btn');
  const addAnnouncementBtn = document.getElementById('add-announcement-btn');

  // Partners DOM
  const partnerFiltersEl = document.getElementById('partner-status-filters');
  const partnerSearchEl = document.getElementById('partners-search-input');
  const partnerTableWrapEl = document.getElementById('partners-table-container');
  const partnerInspectorEl = document.getElementById('partner-inspector');
  const exportPartnersBtn = document.getElementById('export-partners-csv-btn');

  // Media DOM
  const mediaFiltersEl = document.getElementById('media-type-filters');
  const mediaSearchEl = document.getElementById('media-search-input');
  const mediaListEl = document.getElementById('media-list-container');
  const addMediaBtn = document.getElementById('add-media-btn');

  // Modal DOM
  const modalBackdropEl = document.getElementById('admin-editor-modal');
  const modalTitleEl = document.getElementById('modal-title');
  const modalFormEl = document.getElementById('modal-editor-form');
  const modalFieldsEl = document.getElementById('modal-form-fields');
  const modalErrorEl = document.getElementById('modal-form-error');
  const modalCloseBtn = document.getElementById('modal-close-btn');
  const modalCancelBtn = document.getElementById('modal-cancel-btn');
  const modalSaveBtn = document.getElementById('modal-save-btn');

  const state = {
    user: null,
    activeView: 'overview',
    consultations: [],
    partners: [],
    cmsPrograms: [],
    cmsAnnouncements: [],
    mediaResources: [],
    loadingConsultations: true,
    loadingPartners: true,
    loadingCms: true,
    loadingMedia: true,
    inquiryStatusFilter: 'all',
    inquirySearch: '',
    selectedInquiryId: null,
    pendingInquiryDeleteId: null,
    partnerStatusFilter: 'all',
    partnerSearch: '',
    selectedPartnerId: null,
    pendingPartnerDeleteId: null,
    cmsTab: 'programs',
    cmsSearch: '',
    mediaTypeFilter: 'all',
    mediaSearch: '',
    modalContext: null,
  };

  let unsubscribers = [];
  let idleSecondsRemaining = 1800; // 30 minutes
  let idleIntervalId = null;

  function showGlobalFeedback(msg) {
    if (!globalFeedbackEl) return;
    if (!msg) {
      globalFeedbackEl.hidden = true;
      return;
    }
    globalFeedbackEl.textContent = msg;
    globalFeedbackEl.hidden = false;
    window.setTimeout(() => {
      globalFeedbackEl.hidden = true;
    }, 4500);
  }

  function showGlobalError(msg) {
    if (!globalErrorEl) return;
    if (!msg) {
      globalErrorEl.hidden = true;
      return;
    }
    globalErrorEl.textContent = msg;
    globalErrorEl.hidden = false;
  }

  /* Sidebar & Drawer Controls */
  function openMobileDrawer() {
    if (sidebarEl) sidebarEl.classList.add('is-open');
    if (sidebarBackdrop) sidebarBackdrop.hidden = false;
    if (mobileMenuTrigger) mobileMenuTrigger.setAttribute('aria-expanded', 'true');
  }

  function closeMobileDrawer() {
    if (sidebarEl) sidebarEl.classList.remove('is-open');
    if (sidebarBackdrop) sidebarBackdrop.hidden = true;
    if (mobileMenuTrigger) mobileMenuTrigger.setAttribute('aria-expanded', 'false');
  }

  if (mobileMenuTrigger) {
    mobileMenuTrigger.addEventListener('click', openMobileDrawer);
  }
  if (sidebarCloseBtn) {
    sidebarCloseBtn.addEventListener('click', closeMobileDrawer);
  }
  if (sidebarBackdrop) {
    sidebarBackdrop.addEventListener('click', closeMobileDrawer);
  }
  if (desktopCollapseBtn && appEl) {
    desktopCollapseBtn.addEventListener('click', () => {
      appEl.classList.toggle('is-sidebar-collapsed');
    });
  }

  const VIEW_TITLES = {
    overview: 'Overview & Analytics',
    inquiries: 'Student Inquiry & Consultation CRM',
    cms: 'Content & Program CMS',
    partners: 'Sub-Agent & B2B Partner Inquiries',
    media: 'Media, Brochures & Checklists',
  };

  function switchView(viewId) {
    state.activeView = VIEW_TITLES[viewId] ? viewId : 'overview';
    if (topbarTitleEl) {
      topbarTitleEl.textContent = VIEW_TITLES[state.activeView];
    }
    viewSections.forEach((sec) => {
      sec.hidden = sec.getAttribute('data-view-section') !== state.activeView;
    });
    document.querySelectorAll('[data-nav-view]').forEach((btn) => {
      const active = btn.getAttribute('data-nav-view') === state.activeView;
      btn.classList.toggle('is-active', active);
    });
    closeMobileDrawer();
  }

  document.querySelectorAll('[data-nav-view]').forEach((btn) => {
    btn.addEventListener('click', () => {
      switchView(btn.getAttribute('data-nav-view') || 'overview');
    });
  });

  document.querySelectorAll('[data-nav-jump]').forEach((btn) => {
    btn.addEventListener('click', () => {
      switchView(btn.getAttribute('data-nav-jump') || 'overview');
    });
  });

  /* Idle Session Timer (30 min inactivity lock) */
  function resetIdleTimer() {
    idleSecondsRemaining = 1800;
  }

  function startIdleTimer() {
    if (idleIntervalId) window.clearInterval(idleIntervalId);
    ['click', 'keydown', 'touchstart'].forEach((evt) => {
      window.addEventListener(evt, resetIdleTimer, { passive: true });
    });
    idleIntervalId = window.setInterval(async () => {
      idleSecondsRemaining = Math.max(0, idleSecondsRemaining - 1);
      if (sessionTimerEl) {
        const mins = String(Math.floor(idleSecondsRemaining / 60)).padStart(2, '0');
        const secs = String(idleSecondsRemaining % 60).padStart(2, '0');
        sessionTimerEl.textContent = 'Session: ' + mins + ':' + secs;
      }
      if (idleSecondsRemaining <= 0) {
        window.clearInterval(idleIntervalId);
        await signOut(auth).catch(() => {});
        window.location.replace('./login.html?reason=timeout');
      }
    }, 1000);
  }

  if (signoutBtn) {
    signoutBtn.addEventListener('click', async () => {
      unsubscribers.forEach((fn) => fn());
      unsubscribers = [];
      await signOut(auth).catch(() => {});
      window.location.replace('./login.html');
    });
  }

  /* =========================================================
     RENDERERS: KPI, OVERVIEW, CRM, CMS, PARTNERS, MEDIA
     ========================================================= */
  function updateKpis() {
    const totalInq = state.consultations.length;
    const pendingInq = state.consultations.filter(
      (r) => r.status === 'pending' || r.status === 'New'
    ).length;
    const publishedCms =
      state.cmsPrograms.filter((p) => p.published).length +
      state.cmsAnnouncements.filter((a) => a.active).length;
    const partnerCount = state.partners.length;

    if (kpiTotalInquiriesEl) kpiTotalInquiriesEl.textContent = String(totalInq);
    if (kpiPendingInquiriesEl) kpiPendingInquiriesEl.textContent = String(pendingInq);
    if (kpiCmsPublishedEl) kpiCmsPublishedEl.textContent = String(publishedCms);
    if (kpiPartnerInquiriesEl) kpiPartnerInquiriesEl.textContent = String(partnerCount);

    if (navCountInquiriesEl) navCountInquiriesEl.textContent = String(totalInq);
    if (navCountCmsEl) {
      navCountCmsEl.textContent = String(
        state.cmsPrograms.length + state.cmsAnnouncements.length
      );
    }
    if (navCountPartnersEl) navCountPartnersEl.textContent = String(partnerCount);
    if (navCountMediaEl) {
      navCountMediaEl.textContent = String(state.mediaResources.length);
    }
  }

  function renderOverview() {
    if (overviewRecentInquiriesEl) {
      const items = state.consultations.slice(0, 6);
      if (state.loadingConsultations) {
        overviewRecentInquiriesEl.innerHTML =
          '<div class="skeleton-stack"><div class="skeleton-bar"></div><div class="skeleton-bar"></div></div>';
      } else if (items.length === 0) {
        overviewRecentInquiriesEl.innerHTML =
          '<div class="empty-state">No student consultation inquiries recorded yet.</div>';
      } else {
        overviewRecentInquiriesEl.innerHTML = items
          .map(
            (r) =>
              '<div class="record-row">' +
              '<div style="min-width:0;">' +
              '<div style="font-weight:600;">' +
              escapeHtml(r.fullName) +
              '</div>' +
              '<div class="text-muted" style="font-size:0.75rem;">' +
              escapeHtml(r.destination) +
              ' · ' +
              escapeHtml(r.degreeLevel) +
              '</div></div>' +
              '<div style="text-align:right;flex-shrink:0;">' +
              '<span class="status-label"><span class="status-dot ' +
              getStatusDotClass(r.status) +
              '"></span><span>' +
              escapeHtml(CONSULTATION_STATUS_LABELS[r.status] || r.status) +
              '</span></span>' +
              '<div class="font-mono text-muted tabular-nums" style="font-size:0.7rem;margin-top:0.2rem;">' +
              escapeHtml(formatDateValue(r.createdAt)) +
              '</div></div></div>'
          )
          .join('');
      }
    }

    if (overviewRecentPartnersEl) {
      const items = state.partners.slice(0, 6);
      if (state.loadingPartners) {
        overviewRecentPartnersEl.innerHTML =
          '<div class="skeleton-stack"><div class="skeleton-bar"></div><div class="skeleton-bar"></div></div>';
      } else if (items.length === 0) {
        overviewRecentPartnersEl.innerHTML =
          '<div class="empty-state">No B2B partner or sub-agent requests recorded yet.</div>';
      } else {
        overviewRecentPartnersEl.innerHTML = items
          .map(
            (p) =>
              '<div class="record-row">' +
              '<div style="min-width:0;">' +
              '<div style="font-weight:600;">' +
              escapeHtml(p.organizationName) +
              '</div>' +
              '<div class="text-muted" style="font-size:0.75rem;">' +
              escapeHtml(p.contactName) +
              ' · ' +
              escapeHtml(p.country) +
              '</div></div>' +
              '<div style="text-align:right;flex-shrink:0;">' +
              '<span class="status-label"><span class="status-dot ' +
              getStatusDotClass(p.status) +
              '"></span><span>' +
              escapeHtml(PARTNER_STATUS_LABELS[p.status] || p.status) +
              '</span></span>' +
              '<div class="font-mono text-muted tabular-nums" style="font-size:0.7rem;margin-top:0.2rem;">' +
              escapeHtml(p.partnerType) +
              '</div></div></div>'
          )
          .join('');
      }
    }
  }

  function getFilteredInquiries() {
    const q = state.inquirySearch.trim().toLowerCase();
    return state.consultations.filter((r) => {
      const statusOk =
        state.inquiryStatusFilter === 'all' ||
        r.status === state.inquiryStatusFilter;
      const searchOk =
        !q ||
        String(r.fullName).toLowerCase().includes(q) ||
        String(r.email).toLowerCase().includes(q) ||
        String(r.phone).toLowerCase().includes(q) ||
        String(r.destination).toLowerCase().includes(q) ||
        String(r.degreeLevel).toLowerCase().includes(q);
      return statusOk && searchOk;
    });
  }

  function renderInquiryFilters() {
    if (!inquiryFiltersEl) return;
    const allFilters = ['all', ...CONSULTATION_STATUS_LIST];
    inquiryFiltersEl.innerHTML = allFilters
      .map((st) => {
        const active = state.inquiryStatusFilter === st;
        const label =
          st === 'all' ? 'All' : CONSULTATION_STATUS_LABELS[st] || st;
        return (
          '<button type="button" class="filter-chip' +
          (active ? ' is-active' : '') +
          '" data-inq-filter="' +
          escapeHtml(st) +
          '">' +
          escapeHtml(label) +
          '</button>'
        );
      })
      .join('');
  }

  function renderInquiriesTable() {
    if (!inquiryTableWrapEl) return;
    if (state.loadingConsultations) {
      inquiryTableWrapEl.innerHTML =
        '<div class="skeleton-stack"><div class="skeleton-bar"></div><div class="skeleton-bar"></div><div class="skeleton-bar"></div></div>';
      return;
    }
    const rows = getFilteredInquiries();
    if (rows.length === 0) {
      inquiryTableWrapEl.innerHTML =
        '<div class="empty-state">No consultation bookings match your filter criteria.</div>';
      return;
    }

    inquiryTableWrapEl.innerHTML =
      '<div class="admin-table-wrap"><table class="admin-table"><thead><tr>' +
      '<th>Student</th><th>Destination</th><th>Stage / Status</th><th style="text-align:right;">Submitted</th>' +
      '</tr></thead><tbody>' +
      rows
        .map((r) => {
          const selected = r.id === state.selectedInquiryId;
          return (
            '<tr class="is-selectable' +
            (selected ? ' is-selected' : '') +
            '" data-inq-id="' +
            escapeHtml(r.id) +
            '">' +
            '<td><div style="font-weight:600;">' +
            escapeHtml(r.fullName) +
            '</div><div class="text-muted" style="font-size:0.75rem;">' +
            escapeHtml(r.email) +
            '</div></td>' +
            '<td><div>' +
            escapeHtml(r.destination) +
            '</div><div class="text-muted" style="font-size:0.75rem;">' +
            escapeHtml(r.degreeLevel) +
            '</div></td>' +
            '<td><span class="status-label"><span class="status-dot ' +
            getStatusDotClass(r.status) +
            '"></span><span>' +
            escapeHtml(CONSULTATION_STATUS_LABELS[r.status] || r.status) +
            '</span></span></td>' +
            '<td class="font-mono text-muted tabular-nums" style="text-align:right;white-space:nowrap;font-size:0.75rem;">' +
            escapeHtml(formatDateValue(r.createdAt)) +
            '</td></tr>'
          );
        })
        .join('') +
      '</tbody></table></div>';
  }

  function renderInquiryInspector() {
    if (!inquiryInspectorEl) return;
    const rec = state.consultations.find(
      (r) => r.id === state.selectedInquiryId
    );
    if (!rec) {
      inquiryInspectorEl.innerHTML =
        '<div class="empty-state">Select a student inquiry from the table to inspect details, update CRM status, or save counselor notes.</div>';
      return;
    }

    const confirmDelete = state.pendingInquiryDeleteId === rec.id;
    const optionsHtml = CONSULTATION_STATUS_LIST.map(
      (st) =>
        '<option value="' +
        escapeHtml(st) +
        '"' +
        (rec.status === st ? ' selected' : '') +
        '>' +
        escapeHtml(CONSULTATION_STATUS_LABELS[st] || st) +
        '</option>'
    ).join('');

    inquiryInspectorEl.innerHTML =
      '<div style="display:flex;align-items:flex-start;justify-content:space-between;gap:0.75rem;padding-bottom:0.85rem;border-bottom:1px solid var(--admin-border);">' +
      '<div style="min-width:0;"><p class="font-mono text-muted" style="margin:0;font-size:0.72rem;">Ref: ' +
      escapeHtml(rec.id) +
      '</p><h3 class="panel-title" style="margin-top:0.25rem;">' +
      escapeHtml(rec.fullName) +
      '</h3></div>' +
      (confirmDelete
        ? '<div style="display:flex;gap:0.4rem;flex-wrap:wrap;">' +
          '<button type="button" id="confirm-delete-inq-btn" class="admin-btn admin-btn-danger admin-btn-sm">Confirm Delete</button>' +
          '<button type="button" id="cancel-delete-inq-btn" class="admin-btn admin-btn-secondary admin-btn-sm">Cancel</button></div>'
        : '<button type="button" id="request-delete-inq-btn" class="admin-btn-icon" aria-label="Delete inquiry" title="Delete booking">' +
          '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg></button>') +
      '</div>' +
      '<dl class="inspector-dl">' +
      '<div><dt>Contact</dt><dd>' +
      escapeHtml(rec.email) +
      ' · ' +
      escapeHtml(rec.phone) +
      '</dd></div>' +
      '<div><dt>Destination &amp; Degree</dt><dd>' +
      escapeHtml(rec.destination) +
      ' · ' +
      escapeHtml(rec.degreeLevel) +
      '</dd></div>' +
      '<div><dt>Preferred Date &amp; Time</dt><dd class="font-mono text-cyan tabular-nums">' +
      escapeHtml(rec.preferredDateTime) +
      '</dd></div>' +
      '<div><dt>Student Notes</dt><dd class="inspector-note-preview">' +
      escapeHtml(rec.message || 'No additional notes provided.') +
      '</dd></div></dl>' +
      '<form id="inquiry-update-form" style="margin-top:1.1rem;padding-top:1rem;border-top:1px solid var(--admin-border);display:flex;flex-direction:column;gap:0.85rem;">' +
      '<div><label for="inspector-inq-status" class="admin-field-label">CRM Stage / Status</label>' +
      '<select id="inspector-inq-status" class="admin-select">' +
      optionsHtml +
      '</select></div>' +
      '<div><label for="inspector-inq-notes" class="admin-field-label">Internal Counselor Notes</label>' +
      '<textarea id="inspector-inq-notes" class="admin-textarea" maxlength="1000" placeholder="Shortlisted universities, scholarship match, or call summary...">' +
      escapeHtml(rec.adminNotes || '') +
      '</textarea></div>' +
      '<div style="display:flex;justify-content:flex-end;">' +
      '<button type="submit" id="save-inq-btn" class="admin-btn admin-btn-primary">Save Lead Update</button>' +
      '</div></form>';

    const reqDelBtn = document.getElementById('request-delete-inq-btn');
    if (reqDelBtn) {
      reqDelBtn.addEventListener('click', () => {
        state.pendingInquiryDeleteId = rec.id;
        renderInquiryInspector();
      });
    }
    const cancelDelBtn = document.getElementById('cancel-delete-inq-btn');
    if (cancelDelBtn) {
      cancelDelBtn.addEventListener('click', () => {
        state.pendingInquiryDeleteId = null;
        renderInquiryInspector();
      });
    }
    const confDelBtn = document.getElementById('confirm-delete-inq-btn');
    if (confDelBtn) {
      confDelBtn.addEventListener('click', async () => {
        confDelBtn.disabled = true;
        try {
          await deleteDoc(doc(db, 'consultations', rec.id));
          state.selectedInquiryId = null;
          state.pendingInquiryDeleteId = null;
          showGlobalFeedback('Consultation record deleted.');
        } catch (err) {
          handleFirestoreError(
            err,
            OperationType.DELETE,
            'consultations/' + rec.id
          );
        }
      });
    }

    const updateForm = document.getElementById('inquiry-update-form');
    if (updateForm) {
      updateForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const statusSel = document.getElementById('inspector-inq-status');
        const notesEl = document.getElementById('inspector-inq-notes');
        const saveBtn = document.getElementById('save-inq-btn');
        const nextStatus = statusSel ? statusSel.value : rec.status;
        const nextNotes = sanitizeInput(notesEl ? notesEl.value : '').slice(
          0,
          1000
        );
        if (hasUnsafeScript(nextNotes)) {
          showGlobalError('Unsupported script characters detected in notes.');
          return;
        }
        if (saveBtn) {
          saveBtn.disabled = true;
          saveBtn.textContent = 'Saving...';
        }
        try {
          await updateDoc(doc(db, 'consultations', rec.id), {
            status: nextStatus,
            adminNotes: nextNotes,
            updatedAt: serverTimestamp(),
          });
          showGlobalFeedback('Consultation lead updated successfully.');
        } catch (err) {
          showGlobalError('Could not update consultation lead.');
          handleFirestoreError(
            err,
            OperationType.UPDATE,
            'consultations/' + rec.id
          );
        } finally {
          if (saveBtn) {
            saveBtn.disabled = false;
            saveBtn.textContent = 'Save Lead Update';
          }
        }
      });
    }
  }

  /* =========================================================
     PARTNERS CRM RENDERERS
     ========================================================= */
  function getFilteredPartners() {
    const q = state.partnerSearch.trim().toLowerCase();
    return state.partners.filter((p) => {
      const statusOk =
        state.partnerStatusFilter === 'all' ||
        p.status === state.partnerStatusFilter;
      const searchOk =
        !q ||
        String(p.organizationName).toLowerCase().includes(q) ||
        String(p.contactName).toLowerCase().includes(q) ||
        String(p.email).toLowerCase().includes(q) ||
        String(p.country).toLowerCase().includes(q) ||
        String(p.partnerType).toLowerCase().includes(q);
      return statusOk && searchOk;
    });
  }

  function renderPartnerFilters() {
    if (!partnerFiltersEl) return;
    const filters = ['all', ...PARTNER_STATUS_LIST];
    partnerFiltersEl.innerHTML = filters
      .map((st) => {
        const active = state.partnerStatusFilter === st;
        const label =
          st === 'all' ? 'All Requests' : PARTNER_STATUS_LABELS[st] || st;
        return (
          '<button type="button" class="filter-chip' +
          (active ? ' is-active' : '') +
          '" data-partner-filter="' +
          escapeHtml(st) +
          '">' +
          escapeHtml(label) +
          '</button>'
        );
      })
      .join('');
  }

  function renderPartnersTable() {
    if (!partnerTableWrapEl) return;
    if (state.loadingPartners) {
      partnerTableWrapEl.innerHTML =
        '<div class="skeleton-stack"><div class="skeleton-bar"></div><div class="skeleton-bar"></div></div>';
      return;
    }
    const rows = getFilteredPartners();
    if (rows.length === 0) {
      partnerTableWrapEl.innerHTML =
        '<div class="empty-state">No B2B partner or sub-agent inquiries match your filter.</div>';
      return;
    }
    partnerTableWrapEl.innerHTML =
      '<div class="admin-table-wrap"><table class="admin-table"><thead><tr>' +
      '<th>Organization</th><th>Country / Type</th><th>Status</th><th style="text-align:right;">Submitted</th>' +
      '</tr></thead><tbody>' +
      rows
        .map((p) => {
          const selected = p.id === state.selectedPartnerId;
          return (
            '<tr class="is-selectable' +
            (selected ? ' is-selected' : '') +
            '" data-partner-id="' +
            escapeHtml(p.id) +
            '">' +
            '<td><div style="font-weight:600;">' +
            escapeHtml(p.organizationName) +
            '</div><div class="text-muted" style="font-size:0.75rem;">' +
            escapeHtml(p.contactName) +
            '</div></td>' +
            '<td><div>' +
            escapeHtml(p.country) +
            '</div><div class="text-muted" style="font-size:0.75rem;">' +
            escapeHtml(p.partnerType) +
            '</div></td>' +
            '<td><span class="status-label"><span class="status-dot ' +
            getStatusDotClass(p.status) +
            '"></span><span>' +
            escapeHtml(PARTNER_STATUS_LABELS[p.status] || p.status) +
            '</span></span></td>' +
            '<td class="font-mono text-muted tabular-nums" style="text-align:right;white-space:nowrap;font-size:0.75rem;">' +
            escapeHtml(formatDateValue(p.createdAt)) +
            '</td></tr>'
          );
        })
        .join('') +
      '</tbody></table></div>';
  }

  function renderPartnerInspector() {
    if (!partnerInspectorEl) return;
    const rec = state.partners.find((p) => p.id === state.selectedPartnerId);
    if (!rec) {
      partnerInspectorEl.innerHTML =
        '<div class="empty-state">Select a partner inquiry from the table to review details and update approval status.</div>';
      return;
    }
    const confirmDelete = state.pendingPartnerDeleteId === rec.id;
    const opts = PARTNER_STATUS_LIST.map(
      (st) =>
        '<option value="' +
        escapeHtml(st) +
        '"' +
        (rec.status === st ? ' selected' : '') +
        '>' +
        escapeHtml(PARTNER_STATUS_LABELS[st] || st) +
        '</option>'
    ).join('');

    partnerInspectorEl.innerHTML =
      '<div style="display:flex;align-items:flex-start;justify-content:space-between;gap:0.75rem;padding-bottom:0.85rem;border-bottom:1px solid var(--admin-border);">' +
      '<div><p class="font-mono text-muted" style="margin:0;font-size:0.72rem;">' +
      escapeHtml(rec.partnerType) +
      '</p><h3 class="panel-title" style="margin-top:0.25rem;">' +
      escapeHtml(rec.organizationName) +
      '</h3></div>' +
      (confirmDelete
        ? '<div style="display:flex;gap:0.4rem;">' +
          '<button type="button" id="confirm-del-partner-btn" class="admin-btn admin-btn-danger admin-btn-sm">Confirm Delete</button>' +
          '<button type="button" id="cancel-del-partner-btn" class="admin-btn admin-btn-secondary admin-btn-sm">Cancel</button></div>'
        : '<button type="button" id="req-del-partner-btn" class="admin-btn-icon" aria-label="Delete partner inquiry"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg></button>') +
      '</div>' +
      '<dl class="inspector-dl">' +
      '<div><dt>Primary Contact</dt><dd>' +
      escapeHtml(rec.contactName) +
      ' · ' +
      escapeHtml(rec.email) +
      ' · ' +
      escapeHtml(rec.phone) +
      '</dd></div>' +
      '<div><dt>Region &amp; Projected Annual Volume</dt><dd>' +
      escapeHtml(rec.country) +
      ' · <span class="font-mono text-amber">' +
      escapeHtml(rec.estimatedAnnualStudents) +
      ' students/yr</span></dd></div>' +
      '<div><dt>Proposal Summary</dt><dd class="inspector-note-preview">' +
      escapeHtml(rec.message || 'No proposal notes submitted.') +
      '</dd></div></dl>' +
      '<form id="partner-update-form" style="margin-top:1.1rem;padding-top:1rem;border-top:1px solid var(--admin-border);display:flex;flex-direction:column;gap:0.85rem;">' +
      '<div><label for="inspector-partner-status" class="admin-field-label">Onboarding Status</label>' +
      '<select id="inspector-partner-status" class="admin-select">' +
      opts +
      '</select></div>' +
      '<div><label for="inspector-partner-notes" class="admin-field-label">Agreement &amp; Commission Notes</label>' +
      '<textarea id="inspector-partner-notes" class="admin-textarea" maxlength="1000" placeholder="MOU signed date, territory scope, compliance notes...">' +
      escapeHtml(rec.adminNotes || '') +
      '</textarea></div>' +
      '<div style="display:flex;justify-content:flex-end;">' +
      '<button type="submit" id="save-partner-btn" class="admin-btn admin-btn-primary">Save Partner Review</button>' +
      '</div></form>';

    const reqDel = document.getElementById('req-del-partner-btn');
    if (reqDel) {
      reqDel.addEventListener('click', () => {
        state.pendingPartnerDeleteId = rec.id;
        renderPartnerInspector();
      });
    }
    const cancelDel = document.getElementById('cancel-del-partner-btn');
    if (cancelDel) {
      cancelDel.addEventListener('click', () => {
        state.pendingPartnerDeleteId = null;
        renderPartnerInspector();
      });
    }
    const confDel = document.getElementById('confirm-del-partner-btn');
    if (confDel) {
      confDel.addEventListener('click', async () => {
        confDel.disabled = true;
        try {
          await deleteDoc(doc(db, 'partnerInquiries', rec.id));
          state.selectedPartnerId = null;
          state.pendingPartnerDeleteId = null;
          showGlobalFeedback('Partner inquiry removed.');
        } catch (err) {
          handleFirestoreError(
            err,
            OperationType.DELETE,
            'partnerInquiries/' + rec.id
          );
        }
      });
    }

    const updateForm = document.getElementById('partner-update-form');
    if (updateForm) {
      updateForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const stEl = document.getElementById('inspector-partner-status');
        const notesEl = document.getElementById('inspector-partner-notes');
        const btn = document.getElementById('save-partner-btn');
        const nextNotes = sanitizeInput(notesEl ? notesEl.value : '').slice(
          0,
          1000
        );
        if (hasUnsafeScript(nextNotes)) {
          showGlobalError('Unsupported script characters detected in notes.');
          return;
        }
        if (btn) {
          btn.disabled = true;
          btn.textContent = 'Saving...';
        }
        try {
          await updateDoc(doc(db, 'partnerInquiries', rec.id), {
            status: stEl ? stEl.value : rec.status,
            adminNotes: nextNotes,
            updatedAt: serverTimestamp(),
          });
          showGlobalFeedback('Partner inquiry updated.');
        } catch (err) {
          showGlobalError('Could not save partner review.');
          handleFirestoreError(
            err,
            OperationType.UPDATE,
            'partnerInquiries/' + rec.id
          );
        } finally {
          if (btn) {
            btn.disabled = false;
            btn.textContent = 'Save Partner Review';
          }
        }
      });
    }
  }

  /* =========================================================
     CMS & MEDIA RENDERERS
     ========================================================= */
  function renderCms() {
    if (!cmsListEl) return;
    if (state.loadingCms) {
      cmsListEl.innerHTML =
        '<div class="skeleton-stack"><div class="skeleton-bar"></div><div class="skeleton-bar"></div></div>';
      return;
    }

    const q = state.cmsSearch.trim().toLowerCase();
    if (state.cmsTab === 'programs') {
      const items = state.cmsPrograms.filter(
        (item) =>
          !q ||
          String(item.title).toLowerCase().includes(q) ||
          String(item.country).toLowerCase().includes(q) ||
          String(item.category).toLowerCase().includes(q)
      );
      if (items.length === 0) {
        cmsListEl.innerHTML =
          '<div class="empty-state" style="grid-column:1/-1;">No dynamic universities, destinations, or scholarships published yet. Click "+ Add Program / University" to publish live items.</div>';
        return;
      }
      cmsListEl.innerHTML = items
        .map(
          (item) =>
            '<article class="cms-item">' +
            '<div><div style="display:flex;align-items:center;justify-content:space-between;gap:0.5rem;">' +
            '<span class="font-mono text-cyan" style="font-size:0.72rem;text-transform:uppercase;">' +
            escapeHtml(item.category) +
            ' · ' +
            escapeHtml(item.country) +
            '</span>' +
            '<span class="status-label"><span class="status-dot ' +
            (item.published ? 'status-dot--emerald' : 'status-dot--muted') +
            '"></span><span>' +
            (item.published ? 'Published' : 'Draft') +
            '</span></span></div>' +
            '<h3 class="panel-title" style="margin-top:0.45rem;">' +
            escapeHtml(item.title) +
            '</h3>' +
            '<p class="text-amber" style="margin:0.25rem 0 0;font-size:0.78rem;font-weight:600;">' +
            escapeHtml(item.programLevel) +
            (item.highlightMetric ? ' · ' + escapeHtml(item.highlightMetric) : '') +
            '</p><p class="text-secondary" style="margin:0.55rem 0 0;font-size:0.82rem;">' +
            escapeHtml(item.summary) +
            '</p></div>' +
            '<div style="display:flex;flex-wrap:wrap;gap:0.5rem;padding-top:0.75rem;border-top:1px solid var(--admin-border);">' +
            '<button type="button" class="admin-btn admin-btn-secondary admin-btn-sm" data-edit-program="' +
            escapeHtml(item.id) +
            '">Edit</button>' +
            '<button type="button" class="admin-btn admin-btn-danger admin-btn-sm" data-delete-program="' +
            escapeHtml(item.id) +
            '">Delete</button></div></article>'
        )
        .join('');
    } else {
      const items = state.cmsAnnouncements.filter(
        (item) =>
          !q ||
          String(item.title).toLowerCase().includes(q) ||
          String(item.message).toLowerCase().includes(q)
      );
      if (items.length === 0) {
        cmsListEl.innerHTML =
          '<div class="empty-state" style="grid-column:1/-1;">No promotional banners created yet. Click "+ Add Banner Notice" to publish a live announcement.</div>';
        return;
      }
      cmsListEl.innerHTML = items
        .map(
          (item) =>
            '<article class="cms-item">' +
            '<div><div style="display:flex;align-items:center;justify-content:space-between;gap:0.5rem;">' +
            '<span class="font-mono text-amber" style="font-size:0.72rem;">' +
            escapeHtml(item.badgeLabel) +
            '</span>' +
            '<span class="status-label"><span class="status-dot ' +
            (item.active ? 'status-dot--emerald' : 'status-dot--muted') +
            '"></span><span>' +
            (item.active ? 'Live Banner' : 'Paused') +
            '</span></span></div>' +
            '<h3 class="panel-title" style="margin-top:0.45rem;">' +
            escapeHtml(item.title) +
            '</h3>' +
            '<p class="text-secondary" style="margin:0.5rem 0 0;font-size:0.82rem;">' +
            escapeHtml(item.message) +
            '</p></div>' +
            '<div style="display:flex;flex-wrap:wrap;gap:0.5rem;padding-top:0.75rem;border-top:1px solid var(--admin-border);">' +
            '<button type="button" class="admin-btn admin-btn-secondary admin-btn-sm" data-edit-announcement="' +
            escapeHtml(item.id) +
            '">Edit</button>' +
            '<button type="button" class="admin-btn admin-btn-danger admin-btn-sm" data-delete-announcement="' +
            escapeHtml(item.id) +
            '">Delete</button></div></article>'
        )
        .join('');
    }
  }

  function renderMediaFilters() {
    if (!mediaFiltersEl) return;
    const types = ['all', 'brochure', 'checklist', 'poster', 'guide'];
    mediaFiltersEl.innerHTML = types
      .map(
        (t) =>
          '<button type="button" class="filter-chip' +
          (state.mediaTypeFilter === t ? ' is-active' : '') +
          '" data-media-filter="' +
          escapeHtml(t) +
          '">' +
          escapeHtml(t === 'all' ? 'All Resources' : t[0].toUpperCase() + t.slice(1) + 's') +
          '</button>'
      )
      .join('');
  }

  function renderMediaList() {
    if (!mediaListEl) return;
    if (state.loadingMedia) {
      mediaListEl.innerHTML =
        '<div class="skeleton-stack"><div class="skeleton-bar"></div><div class="skeleton-bar"></div></div>';
      return;
    }
    const q = state.mediaSearch.trim().toLowerCase();
    const items = state.mediaResources.filter((item) => {
      const typeOk =
        state.mediaTypeFilter === 'all' ||
        item.resourceType === state.mediaTypeFilter;
      const searchOk =
        !q ||
        String(item.title).toLowerCase().includes(q) ||
        String(item.country).toLowerCase().includes(q) ||
        String(item.description).toLowerCase().includes(q);
      return typeOk && searchOk;
    });
    if (items.length === 0) {
      mediaListEl.innerHTML =
        '<div class="empty-state" style="grid-column:1/-1;">No brochures, checklists, or promotional documents added yet.</div>';
      return;
    }
    mediaListEl.innerHTML = items
      .map(
        (item) =>
          '<article class="cms-item">' +
          '<div><div style="display:flex;align-items:center;justify-content:space-between;gap:0.5rem;">' +
          '<span class="font-mono text-cyan" style="font-size:0.72rem;text-transform:uppercase;">' +
          escapeHtml(item.resourceType) +
          ' · ' +
          escapeHtml(item.country) +
          '</span>' +
          '<span class="status-label"><span class="status-dot ' +
          (item.published ? 'status-dot--emerald' : 'status-dot--muted') +
          '"></span><span>' +
          (item.published ? 'Published' : 'Hidden') +
          '</span></span></div>' +
          '<h3 class="panel-title" style="margin-top:0.45rem;">' +
          escapeHtml(item.title) +
          '</h3>' +
          '<p class="text-secondary" style="margin:0.45rem 0 0;font-size:0.82rem;">' +
          escapeHtml(item.description || 'Verified downloadable resource.') +
          '</p>' +
          '<p class="font-mono text-muted" style="margin:0.5rem 0 0;font-size:0.72rem;word-break:break-all;">' +
          escapeHtml(item.fileUrl) +
          (item.fileSizeLabel ? ' (' + escapeHtml(item.fileSizeLabel) + ')' : '') +
          '</p></div>' +
          '<div style="display:flex;flex-wrap:wrap;gap:0.5rem;padding-top:0.75rem;border-top:1px solid var(--admin-border);">' +
          '<a href="' +
          escapeHtml(toSafePublicHref(item.fileUrl)) +
          '" target="_blank" rel="noopener noreferrer" class="admin-btn admin-btn-secondary admin-btn-sm">Open File</a>' +
          '<button type="button" class="admin-btn admin-btn-secondary admin-btn-sm" data-edit-media="' +
          escapeHtml(item.id) +
          '">Edit</button>' +
          '<button type="button" class="admin-btn admin-btn-danger admin-btn-sm" data-delete-media="' +
          escapeHtml(item.id) +
          '">Delete</button></div></article>'
      )
      .join('');
  }

  /* =========================================================
     MODAL EDITOR (PROGRAMS, ANNOUNCEMENTS, MEDIA)
     ========================================================= */
  function openModal(context, item = null) {
    state.modalContext = { type: context, id: item ? item.id : null };
    if (modalErrorEl) {
      modalErrorEl.hidden = true;
      modalErrorEl.textContent = '';
    }
    if (!modalBackdropEl || !modalFieldsEl || !modalTitleEl) return;

    if (context === 'program') {
      modalTitleEl.textContent = item
        ? 'Edit Featured Program / University'
        : 'Add Featured Program / University';
      const v = item || {
        category: 'university',
        title: '',
        country: 'Malaysia',
        subtitle: '',
        programLevel: 'Undergraduate & Masters',
        summary: '',
        highlightMetric: '',
        ctaUrl: './destinations.html',
        sortOrder: 10,
        published: true,
      };
      modalFieldsEl.innerHTML =
        '<div><label for="m-category" class="admin-field-label">Category *</label>' +
        '<select id="m-category" class="admin-select">' +
        ['university', 'destination', 'scholarship']
          .map(
            (c) =>
              '<option value="' +
              c +
              '"' +
              (v.category === c ? ' selected' : '') +
              '>' +
              c[0].toUpperCase() +
              c.slice(1) +
              '</option>'
          )
          .join('') +
        '</select></div>' +
        '<div><label for="m-country" class="admin-field-label">Country / Region *</label>' +
        '<input id="m-country" class="admin-input" required maxlength="80" value="' +
        escapeHtml(v.country) +
        '" placeholder="e.g., Germany, Canada, Malaysia" /></div>' +
        '<div class="form-col-full"><label for="m-title" class="admin-field-label">Title *</label>' +
        '<input id="m-title" class="admin-input" required maxlength="160" value="' +
        escapeHtml(v.title) +
        '" placeholder="e.g., IU International University of Applied Sciences" /></div>' +
        '<div><label for="m-subtitle" class="admin-field-label">City / Institution Subtitle</label>' +
        '<input id="m-subtitle" class="admin-input" maxlength="160" value="' +
        escapeHtml(v.subtitle) +
        '" placeholder="e.g., Berlin & Bad Honnef" /></div>' +
        '<div><label for="m-level" class="admin-field-label">Study Levels *</label>' +
        '<input id="m-level" class="admin-input" required maxlength="80" value="' +
        escapeHtml(v.programLevel) +
        '" placeholder="e.g., Undergraduate, Masters" /></div>' +
        '<div class="form-col-full"><label for="m-summary" class="admin-field-label">Summary / Highlights *</label>' +
        '<textarea id="m-summary" class="admin-textarea" required maxlength="1000" placeholder="Key tuition, intake, and scholarship details...">' +
        escapeHtml(v.summary) +
        '</textarea></div>' +
        '<div><label for="m-metric" class="admin-field-label">Highlight Callout</label>' +
        '<input id="m-metric" class="admin-input" maxlength="160" value="' +
        escapeHtml(v.highlightMetric) +
        '" placeholder="e.g., Up to 50% Merit Waiver" /></div>' +
        '<div><label for="m-ctaurl" class="admin-field-label">Destination Link (HTTPS or ./page.html)</label>' +
        '<input id="m-ctaurl" class="admin-input" maxlength="400" value="' +
        escapeHtml(v.ctaUrl) +
        '" placeholder="./destinations.html" /></div>' +
        '<div><label for="m-sort" class="admin-field-label">Sort Order</label>' +
        '<input id="m-sort" type="number" min="0" max="9999" class="admin-input" value="' +
        escapeHtml(String(v.sortOrder ?? 10)) +
        '" /></div>' +
        '<div><label class="checkbox-row"><input id="m-published" type="checkbox"' +
        (v.published ? ' checked' : '') +
        ' /><span>Published on live website</span></label></div>';
    } else if (context === 'announcement') {
      modalTitleEl.textContent = item
        ? 'Edit Promotional Banner'
        : 'Add Promotional Banner';
      const v = item || {
        badgeLabel: 'Intake Open',
        title: '',
        message: '',
        ctaText: 'Book Consultation',
        ctaUrl: './contact.html',
        tone: 'cyan',
        active: true,
      };
      modalFieldsEl.innerHTML =
        '<div><label for="m-badge" class="admin-field-label">Badge Tag *</label>' +
        '<input id="m-badge" class="admin-input" required maxlength="40" value="' +
        escapeHtml(v.badgeLabel) +
        '" placeholder="e.g., Fall 2026 Open" /></div>' +
        '<div><label for="m-tone" class="admin-field-label">Accent Color *</label>' +
        '<select id="m-tone" class="admin-select">' +
        ['cyan', 'amber', 'indigo']
          .map(
            (t) =>
              '<option value="' +
              t +
              '"' +
              (v.tone === t ? ' selected' : '') +
              '>' +
              t[0].toUpperCase() +
              t.slice(1) +
              '</option>'
          )
          .join('') +
        '</select></div>' +
        '<div class="form-col-full"><label for="m-atitle" class="admin-field-label">Headline *</label>' +
        '<input id="m-atitle" class="admin-input" required maxlength="140" value="' +
        escapeHtml(v.title) +
        '" placeholder="e.g., September Intake Application Fee Waivers" /></div>' +
        '<div class="form-col-full"><label for="m-amsg" class="admin-field-label">Message *</label>' +
        '<textarea id="m-amsg" class="admin-textarea" required maxlength="500">' +
        escapeHtml(v.message) +
        '</textarea></div>' +
        '<div><label for="m-ctatext" class="admin-field-label">Button Label *</label>' +
        '<input id="m-ctatext" class="admin-input" required maxlength="60" value="' +
        escapeHtml(v.ctaText) +
        '" /></div>' +
        '<div><label for="m-actaurl" class="admin-field-label">Button Link (HTTPS or ./page.html)</label>' +
        '<input id="m-actaurl" class="admin-input" maxlength="400" value="' +
        escapeHtml(v.ctaUrl) +
        '" /></div>' +
        '<div class="form-col-full"><label class="checkbox-row"><input id="m-active" type="checkbox"' +
        (v.active ? ' checked' : '') +
        ' /><span>Display live banner on public website</span></label></div>';
    } else {
      modalTitleEl.textContent = item
        ? 'Edit Media / Document Resource'
        : 'Add Media / Document Resource';
      const v = item || {
        resourceType: 'brochure',
        country: 'Global',
        title: '',
        fileUrl: './assets/',
        fileSizeLabel: 'PDF Guide',
        description: '',
        published: true,
      };
      modalFieldsEl.innerHTML =
        '<div><label for="m-rtype" class="admin-field-label">Resource Type *</label>' +
        '<select id="m-rtype" class="admin-select">' +
        ['brochure', 'checklist', 'poster', 'guide']
          .map(
            (t) =>
              '<option value="' +
              t +
              '"' +
              (v.resourceType === t ? ' selected' : '') +
              '>' +
              t[0].toUpperCase() +
              t.slice(1) +
              '</option>'
          )
          .join('') +
        '</select></div>' +
        '<div><label for="m-rcountry" class="admin-field-label">Country / Corridor *</label>' +
        '<input id="m-rcountry" class="admin-input" required maxlength="80" value="' +
        escapeHtml(v.country) +
        '" /></div>' +
        '<div class="form-col-full"><label for="m-rtitle" class="admin-field-label">Document Title *</label>' +
        '<input id="m-rtitle" class="admin-input" required maxlength="140" value="' +
        escapeHtml(v.title) +
        '" placeholder="e.g., Malaysia EMGS & Visa Checklist 2026" /></div>' +
        '<div class="form-col-full"><label for="m-rurl" class="admin-field-label">Verified File URL (https://... or ./assets/...) *</label>' +
        '<input id="m-rurl" class="admin-input" required maxlength="400" value="' +
        escapeHtml(v.fileUrl) +
        '" placeholder="https://... or ./assets/docs/checklist.pdf" /></div>' +
        '<div><label for="m-rsize" class="admin-field-label">Format / Size Label</label>' +
        '<input id="m-rsize" class="admin-input" maxlength="40" value="' +
        escapeHtml(v.fileSizeLabel) +
        '" placeholder="e.g., PDF · 1.4 MB" /></div>' +
        '<div><label class="checkbox-row"><input id="m-rpublished" type="checkbox"' +
        (v.published ? ' checked' : '') +
        ' /><span>Visible to public visitors</span></label></div>' +
        '<div class="form-col-full"><label for="m-rdesc" class="admin-field-label">Description</label>' +
        '<textarea id="m-rdesc" class="admin-textarea" maxlength="400">' +
        escapeHtml(v.description) +
        '</textarea></div>';
    }

    modalBackdropEl.hidden = false;
  }

  function closeModal() {
    if (modalBackdropEl) modalBackdropEl.hidden = true;
    state.modalContext = null;
  }

  if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeModal);
  if (modalCancelBtn) modalCancelBtn.addEventListener('click', closeModal);
  if (modalBackdropEl) {
    modalBackdropEl.addEventListener('click', (e) => {
      if (e.target === modalBackdropEl) closeModal();
    });
  }

  if (modalFormEl) {
    modalFormEl.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!state.modalContext || !state.user || !state.user.email) return;

      const setModalErr = (msg) => {
        if (!modalErrorEl) return;
        modalErrorEl.textContent = msg;
        modalErrorEl.hidden = !msg;
      };
      setModalErr('');

      const adminEmail = state.user.email;
      const ctx = state.modalContext;
      if (modalSaveBtn) {
        modalSaveBtn.disabled = true;
        modalSaveBtn.textContent = 'Saving...';
      }

      try {
        if (ctx.type === 'program') {
          const payload = {
            category: document.getElementById('m-category').value,
            title: sanitizeInput(document.getElementById('m-title').value).slice(0, 160),
            country: sanitizeInput(document.getElementById('m-country').value).slice(0, 80),
            subtitle: sanitizeInput(document.getElementById('m-subtitle').value).slice(0, 160),
            programLevel: sanitizeInput(document.getElementById('m-level').value).slice(0, 80),
            summary: sanitizeInput(document.getElementById('m-summary').value).slice(0, 1000),
            highlightMetric: sanitizeInput(document.getElementById('m-metric').value).slice(0, 160),
            ctaUrl: sanitizeInput(document.getElementById('m-ctaurl').value).slice(0, 400),
            sortOrder: Math.max(0, Math.min(9999, Number(document.getElementById('m-sort').value) || 0)),
            published: Boolean(document.getElementById('m-published').checked),
            updatedBy: adminEmail,
            updatedAt: serverTimestamp(),
          };
          if (payload.title.length < 2 || payload.country.length < 2 || payload.summary.length < 2) {
            throw new Error('Title, country, and summary must each be at least 2 characters.');
          }
          if (!isSafeUrlOrPath(payload.ctaUrl)) {
            throw new Error('Link must start with https://, ./, or #.');
          }
          if (ctx.id) {
            await updateDoc(doc(db, 'cmsPrograms', ctx.id), payload);
            showGlobalFeedback('CMS program updated.');
          } else {
            await addDoc(collection(db, 'cmsPrograms'), {
              ...payload,
              createdAt: serverTimestamp(),
            });
            showGlobalFeedback('New CMS program published.');
          }
        } else if (ctx.type === 'announcement') {
          const payload = {
            badgeLabel: sanitizeInput(document.getElementById('m-badge').value).slice(0, 40),
            title: sanitizeInput(document.getElementById('m-atitle').value).slice(0, 140),
            message: sanitizeInput(document.getElementById('m-amsg').value).slice(0, 500),
            ctaText: sanitizeInput(document.getElementById('m-ctatext').value).slice(0, 60),
            ctaUrl: sanitizeInput(document.getElementById('m-actaurl').value).slice(0, 400),
            tone: document.getElementById('m-tone').value,
            active: Boolean(document.getElementById('m-active').checked),
            updatedBy: adminEmail,
            updatedAt: serverTimestamp(),
          };
          if (payload.title.length < 2 || payload.message.length < 2 || payload.badgeLabel.length < 1) {
            throw new Error('Badge, headline, and message are required.');
          }
          if (!isSafeUrlOrPath(payload.ctaUrl)) {
            throw new Error('Link must start with https://, ./, or #.');
          }
          if (ctx.id) {
            await updateDoc(doc(db, 'cmsAnnouncements', ctx.id), payload);
            showGlobalFeedback('Promotional banner updated.');
          } else {
            await addDoc(collection(db, 'cmsAnnouncements'), {
              ...payload,
              createdAt: serverTimestamp(),
            });
            showGlobalFeedback('Promotional banner created.');
          }
        } else {
          const payload = {
            resourceType: document.getElementById('m-rtype').value,
            country: sanitizeInput(document.getElementById('m-rcountry').value).slice(0, 80),
            title: sanitizeInput(document.getElementById('m-rtitle').value).slice(0, 140),
            fileUrl: sanitizeInput(document.getElementById('m-rurl').value).slice(0, 400),
            fileSizeLabel: sanitizeInput(document.getElementById('m-rsize').value).slice(0, 40),
            description: sanitizeInput(document.getElementById('m-rdesc').value).slice(0, 400),
            published: Boolean(document.getElementById('m-rpublished').checked),
            updatedBy: adminEmail,
            updatedAt: serverTimestamp(),
          };
          if (payload.title.length < 2 || payload.country.length < 2) {
            throw new Error('Title and country are required.');
          }
          if (payload.fileUrl.length < 2 || !isSafeUrlOrPath(payload.fileUrl)) {
            throw new Error('File URL must use https:// or ./assets/... relative path.');
          }
          if (ctx.id) {
            await updateDoc(doc(db, 'mediaResources', ctx.id), payload);
            showGlobalFeedback('Document resource updated.');
          } else {
            await addDoc(collection(db, 'mediaResources'), {
              ...payload,
              createdAt: serverTimestamp(),
            });
            showGlobalFeedback('Document resource registered.');
          }
        }
        closeModal();
      } catch (err) {
        setModalErr(err instanceof Error ? err.message : 'Unable to save record.');
      } finally {
        if (modalSaveBtn) {
          modalSaveBtn.disabled = false;
          modalSaveBtn.textContent = 'Save & Publish';
        }
      }
    });
  }

  /* =========================================================
     EVENT DELEGATION & CSV EXPORTS
     ========================================================= */
  if (inquiryFiltersEl) {
    inquiryFiltersEl.addEventListener('click', (e) => {
      const btn = e.target.closest('button[data-inq-filter]');
      if (!btn) return;
      state.inquiryStatusFilter = btn.getAttribute('data-inq-filter') || 'all';
      renderInquiryFilters();
      renderInquiriesTable();
    });
  }
  if (inquirySearchEl) {
    inquirySearchEl.addEventListener('input', () => {
      state.inquirySearch = inquirySearchEl.value;
      renderInquiriesTable();
    });
  }
  if (inquiryTableWrapEl) {
    inquiryTableWrapEl.addEventListener('click', (e) => {
      const row = e.target.closest('tr[data-inq-id]');
      if (!row) return;
      state.selectedInquiryId = row.getAttribute('data-inq-id');
      state.pendingInquiryDeleteId = null;
      renderInquiriesTable();
      renderInquiryInspector();
    });
  }

  if (partnerFiltersEl) {
    partnerFiltersEl.addEventListener('click', (e) => {
      const btn = e.target.closest('button[data-partner-filter]');
      if (!btn) return;
      state.partnerStatusFilter =
        btn.getAttribute('data-partner-filter') || 'all';
      renderPartnerFilters();
      renderPartnersTable();
    });
  }
  if (partnerSearchEl) {
    partnerSearchEl.addEventListener('input', () => {
      state.partnerSearch = partnerSearchEl.value;
      renderPartnersTable();
    });
  }
  if (partnerTableWrapEl) {
    partnerTableWrapEl.addEventListener('click', (e) => {
      const row = e.target.closest('tr[data-partner-id]');
      if (!row) return;
      state.selectedPartnerId = row.getAttribute('data-partner-id');
      state.pendingPartnerDeleteId = null;
      renderPartnersTable();
      renderPartnerInspector();
    });
  }

  if (cmsSubtabsEl) {
    cmsSubtabsEl.addEventListener('click', (e) => {
      const btn = e.target.closest('button[data-cms-tab]');
      if (!btn) return;
      state.cmsTab = btn.getAttribute('data-cms-tab') || 'programs';
      cmsSubtabsEl.querySelectorAll('.filter-chip').forEach((c) => {
        c.classList.toggle(
          'is-active',
          c.getAttribute('data-cms-tab') === state.cmsTab
        );
      });
      renderCms();
    });
  }
  if (cmsSearchEl) {
    cmsSearchEl.addEventListener('input', () => {
      state.cmsSearch = cmsSearchEl.value;
      renderCms();
    });
  }
  if (cmsListEl) {
    cmsListEl.addEventListener('click', async (e) => {
      const editProg = e.target.closest('[data-edit-program]');
      if (editProg) {
        const item = state.cmsPrograms.find(
          (x) => x.id === editProg.getAttribute('data-edit-program')
        );
        if (item) openModal('program', item);
        return;
      }
      const delProg = e.target.closest('[data-delete-program]');
      if (delProg) {
        const id = delProg.getAttribute('data-delete-program');
        delProg.disabled = true;
        try {
          await deleteDoc(doc(db, 'cmsPrograms', id));
          showGlobalFeedback('CMS entry deleted.');
        } catch (err) {
          handleFirestoreError(err, OperationType.DELETE, 'cmsPrograms/' + id);
        }
        return;
      }
      const editAnn = e.target.closest('[data-edit-announcement]');
      if (editAnn) {
        const item = state.cmsAnnouncements.find(
          (x) => x.id === editAnn.getAttribute('data-edit-announcement')
        );
        if (item) openModal('announcement', item);
        return;
      }
      const delAnn = e.target.closest('[data-delete-announcement]');
      if (delAnn) {
        const id = delAnn.getAttribute('data-delete-announcement');
        delAnn.disabled = true;
        try {
          await deleteDoc(doc(db, 'cmsAnnouncements', id));
          showGlobalFeedback('Promotional banner deleted.');
        } catch (err) {
          handleFirestoreError(
            err,
            OperationType.DELETE,
            'cmsAnnouncements/' + id
          );
        }
      }
    });
  }

  if (mediaFiltersEl) {
    mediaFiltersEl.addEventListener('click', (e) => {
      const btn = e.target.closest('button[data-media-filter]');
      if (!btn) return;
      state.mediaTypeFilter = btn.getAttribute('data-media-filter') || 'all';
      renderMediaFilters();
      renderMediaList();
    });
  }
  if (mediaSearchEl) {
    mediaSearchEl.addEventListener('input', () => {
      state.mediaSearch = mediaSearchEl.value;
      renderMediaList();
    });
  }
  if (mediaListEl) {
    mediaListEl.addEventListener('click', async (e) => {
      const editBtn = e.target.closest('[data-edit-media]');
      if (editBtn) {
        const item = state.mediaResources.find(
          (x) => x.id === editBtn.getAttribute('data-edit-media')
        );
        if (item) openModal('media', item);
        return;
      }
      const delBtn = e.target.closest('[data-delete-media]');
      if (delBtn) {
        const id = delBtn.getAttribute('data-delete-media');
        delBtn.disabled = true;
        try {
          await deleteDoc(doc(db, 'mediaResources', id));
          showGlobalFeedback('Document resource deleted.');
        } catch (err) {
          handleFirestoreError(
            err,
            OperationType.DELETE,
            'mediaResources/' + id
          );
        }
      }
    });
  }

  if (addProgramBtn) {
    addProgramBtn.addEventListener('click', () => openModal('program'));
  }
  if (addAnnouncementBtn) {
    addAnnouncementBtn.addEventListener('click', () =>
      openModal('announcement')
    );
  }
  if (addMediaBtn) {
    addMediaBtn.addEventListener('click', () => openModal('media'));
  }
  if (quickAddBtn) {
    quickAddBtn.addEventListener('click', () => {
      if (state.activeView === 'media') {
        openModal('media');
      } else {
        switchView('cms');
        openModal('program');
      }
    });
  }

  function downloadCsv(filename, headers, rows) {
    const csv = [headers.join(','), ...rows].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  }

  if (exportInquiriesBtn) {
    exportInquiriesBtn.addEventListener('click', () => {
      const rows = getFilteredInquiries().map((r) =>
        [
          r.id,
          r.fullName,
          r.email,
          r.phone,
          r.destination,
          r.degreeLevel,
          r.preferredDateTime,
          r.status,
          r.message,
          r.adminNotes,
          formatDateValue(r.createdAt),
        ]
          .map(sanitizeCsvCell)
          .join(',')
      );
      downloadCsv(
        'gex-student-inquiries-' + new Date().toISOString().slice(0, 10) + '.csv',
        [
          'Reference ID',
          'Full Name',
          'Email',
          'Phone',
          'Destination',
          'Degree Level',
          'Preferred Slot',
          'Status',
          'Message',
          'Admin Notes',
          'Submitted',
        ],
        rows
      );
    });
  }

  if (exportPartnersBtn) {
    exportPartnersBtn.addEventListener('click', () => {
      const rows = getFilteredPartners().map((p) =>
        [
          p.id,
          p.organizationName,
          p.contactName,
          p.email,
          p.phone,
          p.country,
          p.partnerType,
          p.estimatedAnnualStudents,
          p.status,
          p.message,
          p.adminNotes,
          formatDateValue(p.createdAt),
        ]
          .map(sanitizeCsvCell)
          .join(',')
      );
      downloadCsv(
        'gex-partner-inquiries-' + new Date().toISOString().slice(0, 10) + '.csv',
        [
          'Reference ID',
          'Organization',
          'Contact Name',
          'Email',
          'Phone',
          'Country',
          'Partner Type',
          'Estimated Annual Students',
          'Status',
          'Message',
          'Admin Notes',
          'Submitted',
        ],
        rows
      );
    });
  }

  /* =========================================================
     REAL-TIME FIRESTORE SUBSCRIPTIONS (ADMIN ONLY)
     ========================================================= */
  function startAdminListeners() {
    unsubscribers.forEach((fn) => fn());
    unsubscribers = [];

    unsubscribers.push(
      onSnapshot(
        query(collection(db, 'consultations'), orderBy('createdAt', 'desc')),
        (snap) => {
          state.consultations = snap.docs.map((d) => ({
            id: d.id,
            ...d.data(),
          }));
          state.loadingConsultations = false;
          updateKpis();
          renderOverview();
          renderInquiriesTable();
          renderInquiryInspector();
        },
        (error) => {
          state.loadingConsultations = false;
          handleFirestoreError(error, OperationType.LIST, 'consultations');
        }
      )
    );

    unsubscribers.push(
      onSnapshot(
        query(collection(db, 'partnerInquiries'), orderBy('createdAt', 'desc')),
        (snap) => {
          state.partners = snap.docs.map((d) => ({
            id: d.id,
            ...d.data(),
          }));
          state.loadingPartners = false;
          updateKpis();
          renderOverview();
          renderPartnersTable();
          renderPartnerInspector();
        },
        (error) => {
          state.loadingPartners = false;
          handleFirestoreError(error, OperationType.LIST, 'partnerInquiries');
        }
      )
    );

    unsubscribers.push(
      onSnapshot(
        query(collection(db, 'cmsPrograms'), orderBy('sortOrder', 'asc')),
        (snap) => {
          state.cmsPrograms = snap.docs.map((d) => ({
            id: d.id,
            ...d.data(),
          }));
          state.loadingCms = false;
          updateKpis();
          renderCms();
        },
        (error) => {
          state.loadingCms = false;
          handleFirestoreError(error, OperationType.LIST, 'cmsPrograms');
        }
      )
    );

    unsubscribers.push(
      onSnapshot(
        query(collection(db, 'cmsAnnouncements'), orderBy('createdAt', 'desc')),
        (snap) => {
          state.cmsAnnouncements = snap.docs.map((d) => ({
            id: d.id,
            ...d.data(),
          }));
          state.loadingCms = false;
          updateKpis();
          renderCms();
        },
        (error) => {
          state.loadingCms = false;
          handleFirestoreError(error, OperationType.LIST, 'cmsAnnouncements');
        }
      )
    );

    unsubscribers.push(
      onSnapshot(
        query(collection(db, 'mediaResources'), orderBy('createdAt', 'desc')),
        (snap) => {
          state.mediaResources = snap.docs.map((d) => ({
            id: d.id,
            ...d.data(),
          }));
          state.loadingMedia = false;
          updateKpis();
          renderMediaList();
        },
        (error) => {
          state.loadingMedia = false;
          handleFirestoreError(error, OperationType.LIST, 'mediaResources');
        }
      )
    );
  }

  /* Initial static UI prep & auth route guard */
  renderInquiryFilters();
  renderPartnerFilters();
  renderMediaFilters();

  onAuthStateChanged(auth, async (user) => {
    if (!user || !user.emailVerified) {
      unsubscribers.forEach((fn) => fn());
      unsubscribers = [];
      window.location.replace('./login.html');
      return;
    }

    const ok = await verifyAdminAccess(user);
    if (!ok) {
      unsubscribers.forEach((fn) => fn());
      unsubscribers = [];
      await signOut(auth).catch(() => {});
      window.location.replace('./login.html?reason=unauthorized');
      return;
    }

    state.user = user;
    if (userEmailEl) {
      userEmailEl.textContent = user.email || 'Authorized Admin';
    }
    if (authGateMsgEl) authGateMsgEl.textContent = 'Access granted.';
    if (authGateEl) authGateEl.hidden = true;
    if (appEl) appEl.hidden = false;

    startIdleTimer();
    startAdminListeners();
  });
}

/* Bootstrap based on data-admin-page */
const pageKind = document.body ? document.body.dataset.adminPage : '';
if (pageKind === 'login') {
  initLoginPage();
} else if (pageKind === 'dashboard') {
  initDashboardPage();
}
