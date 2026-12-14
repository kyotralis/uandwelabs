// UandWe Labs - First-Party Analytics & Activity Tracker
// Visitor ID: first-party cookie (uandwe_vid)
// Session ID: sessionStorage with 30-minute inactivity timeout
// Active Time: estimated from document.visibilityState + recent user interaction

const API_BASE =
  import.meta.env.VITE_API_URL
    ? `${import.meta.env.VITE_API_URL.replace(/\/+$/, '')}/api/analytics`
    : (import.meta.env.VITE_API_BASE ? `${import.meta.env.VITE_API_BASE}/analytics` : '/api/analytics');

const VISITOR_COOKIE = 'uandwe_vid';
const SESSION_COOKIE = 'uandwe_sid';
const SESSION_ACT_COOKIE = 'uandwe_sid_act';
const SESSION_PAGES_KEY = 'uandwe_analytics_pages';
const SESSION_LAST_PATH_KEY = 'uandwe_analytics_last_path';
const SESSION_TIMEOUT_MS = 30 * 60 * 1000; // 30 minutes
const IDLE_THRESHOLD_MS = 2 * 60 * 1000; // 2 minutes without interaction = inactive (stop counting)
const HEARTBEAT_INTERVAL_MS = 25 * 1000; // 25 seconds

function genId(prefix) {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return `${prefix}_${crypto.randomUUID()}`;
  }
  return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
}

function getCookie(name) {
  if (typeof document === 'undefined') return null;
  const match = document.cookie.match(new RegExp(`(?:^|; )${name}=([^;]*)`));
  return match ? decodeURIComponent(match[1]) : null;
}

function setCookie(name, value, days = 365) {
  if (typeof document === 'undefined') return;
  const maxAge = days ? `; Max-Age=${days * 24 * 60 * 60}` : '';
  const secure = typeof window !== 'undefined' && window.location.protocol === 'https:' ? '; Secure' : '';
  document.cookie = `${name}=${encodeURIComponent(value)}; Path=/${maxAge}; SameSite=Lax${secure}`;
}

function setSessionCookie(name, value) {
  // No Max-Age / Expires: shared across all tabs, automatically cleared when browser closes
  setCookie(name, value, 0);
}

export function getOrCreateVisitorId() {
  let vid = getCookie(VISITOR_COOKIE);
  if (!vid) {
    vid = genId('vis');
    setCookie(VISITOR_COOKIE, vid, 365);
  }
  return vid;
}

function getUserAgentFamily() {
  if (typeof navigator === 'undefined') return 'unknown';
  const ua = navigator.userAgent || '';
  if (ua.includes('Edg/')) return 'Edge';
  if (ua.includes('Chrome/')) return 'Chrome';
  if (ua.includes('Firefox/')) return 'Firefox';
  if (ua.includes('Safari/')) return 'Safari';
  return 'Other';
}

const state = {
  initialized: false,
  visitorId: null,
  sessionId: null,
  sessionStartedAt: Date.now(),
  sessionActiveMs: 0,
  sessionIdleMs: 0,
  currentPageViewId: null,
  prevPageViewId: null,
  currentPath: null,
  pageEnteredAt: Date.now(),
  pageActiveMs: 0,
  pageIdleMs: 0,
  lastInteractionAt: Date.now(),
  lastTickAt: Date.now(),
  pageStatsByPath: {},
  heartbeatTimer: null,
  tickTimer: null,
};

function loadPageStats() {
  try {
    const raw = sessionStorage.getItem(SESSION_PAGES_KEY);
    if (raw) state.pageStatsByPath = JSON.parse(raw) || {};
  } catch {
    state.pageStatsByPath = {};
  }
}

function saveCurrentPageStats() {
  if (!state.currentPath || !state.currentPageViewId) return;
  state.pageStatsByPath[state.currentPath] = {
    pageViewId: state.currentPageViewId,
    activeMs: state.pageActiveMs,
    idleMs: state.pageIdleMs,
  };
  try {
    sessionStorage.setItem(SESSION_PAGES_KEY, JSON.stringify(state.pageStatsByPath));
  } catch {}
}

function ensureActiveSession() {
  const now = Date.now();
  const sidCookie = getCookie(SESSION_COOKIE);
  const lastAct = Number(getCookie(SESSION_ACT_COOKIE) || 0);

  const expired = !sidCookie || !lastAct || now - lastAct > SESSION_TIMEOUT_MS;
  if (expired) {
    const sid = genId('sess');
    state.sessionId = sid;
    state.sessionStartedAt = now;
    state.sessionActiveMs = 0;
    state.sessionIdleMs = 0;
    state.prevPageViewId = null;
    state.pageStatsByPath = {};
    setSessionCookie(SESSION_COOKIE, sid);
    setSessionCookie(SESSION_ACT_COOKIE, String(now));
    try {
      sessionStorage.removeItem(SESSION_PAGES_KEY);
      sessionStorage.removeItem(SESSION_LAST_PATH_KEY);
    } catch {}
    sendJson(`${API_BASE}/session/start`, {
      visitorId: state.visitorId,
      sessionId: sid,
      entryPage: typeof window !== 'undefined' ? window.location.pathname : '/',
      userAgentFamily: getUserAgentFamily(),
    });
  } else {
    state.sessionId = sidCookie;
    if (Object.keys(state.pageStatsByPath).length === 0) {
      loadPageStats();
    }
  }
  return state.sessionId;
}

function markInteraction() {
  const now = Date.now();
  state.lastInteractionAt = now;
  setSessionCookie(SESSION_ACT_COOKIE, String(now));
}

function tickEngagement() {
  const now = Date.now();
  const delta = Math.min(now - state.lastTickAt, 5000);
  state.lastTickAt = now;

  const isVisible = typeof document !== 'undefined' ? document.visibilityState === 'visible' : true;
  const isRecentlyActive = now - state.lastInteractionAt <= IDLE_THRESHOLD_MS;

  if (isVisible && isRecentlyActive) {
    state.sessionActiveMs += delta;
    state.pageActiveMs += delta;
  } else {
    state.sessionIdleMs += delta;
    state.pageIdleMs += delta;
  }
}

async function sendJson(url, body, useBeacon = false) {
  try {
    const payload = JSON.stringify(body);
    if (useBeacon && typeof navigator !== 'undefined' && typeof navigator.sendBeacon === 'function') {
      const blob = new Blob([payload], { type: 'application/json' });
      navigator.sendBeacon(url, blob);
      return;
    }
    await fetch(url, {
      method: 'POST',
      credentials: 'include',
      headers: { 'Content-Type': 'application/json' },
      body: payload,
      keepalive: useBeacon,
    });
  } catch {
    // Non-blocking: analytics never breaks app UX
  }
}

export function sendHeartbeat(useBeacon = false) {
  if (!state.initialized || !state.sessionId) return;
  tickEngagement();
  sendJson(
    `${API_BASE}/session/heartbeat`,
    {
      sessionId: state.sessionId,
      visitorId: state.visitorId,
      pageViewId: state.currentPageViewId,
      durationMs: state.sessionActiveMs,
      activeTimeMs: state.sessionActiveMs,
      idleTimeMs: state.sessionIdleMs,
      pageDurationMs: state.pageActiveMs,
      pageActiveTimeMs: state.pageActiveMs,
      pageIdleTimeMs: state.pageIdleMs,
    },
    useBeacon
  );
}

function isAdminPreviewContext() {
  if (typeof window === 'undefined') return false;
  try {
    const params = new URLSearchParams(window.location.search);
    if (params.get('admin') === 'true') return true;
    if (window.self !== window.top) return true;
  } catch {
    return true;
  }
  return false;
}

export function initAnalytics() {
  if (typeof window === 'undefined' || state.initialized || isAdminPreviewContext()) return;
  state.initialized = true;
  state.visitorId = getOrCreateVisitorId();
  ensureActiveSession();

  const onActivity = () => markInteraction();
  window.addEventListener('pointerdown', onActivity, { passive: true });
  window.addEventListener('keydown', onActivity, { passive: true });
  window.addEventListener('scroll', onActivity, { passive: true });

  document.addEventListener('visibilitychange', () => {
    tickEngagement();
    if (document.visibilityState === 'hidden') {
      sendHeartbeat(true);
    }
  });

  window.addEventListener('pagehide', () => {
    tickEngagement();
    sendHeartbeat(true);
  });

  state.tickTimer = setInterval(tickEngagement, 1000);
  state.heartbeatTimer = setInterval(() => sendHeartbeat(false), HEARTBEAT_INTERVAL_MS);
}

export function trackPageView(path, title = '') {
  if (typeof window === 'undefined' || isAdminPreviewContext()) return;
  if (!state.initialized) initAnalytics();
  ensureActiveSession();

  const normalizedPath = path || window.location.pathname || '/';
  // Prevent duplicate consecutive page-view events for the same path
  if (state.currentPath === normalizedPath && state.currentPageViewId) {
    return;
  }

  // Flush duration of previous page view before switching
  if (state.currentPageViewId) {
    saveCurrentPageStats();
    sendHeartbeat(false);
  }

  const now = Date.now();
  const existing = state.pageStatsByPath[normalizedPath];
  const pvId = existing?.pageViewId || genId('pv');
  let lastSessionPath = null;
  try { lastSessionPath = sessionStorage.getItem(SESSION_LAST_PATH_KEY); } catch {}
  const isRefreshSamePage = !state.currentPath && lastSessionPath === normalizedPath && Boolean(existing?.pageViewId);

  state.prevPageViewId = state.currentPageViewId;
  state.currentPageViewId = pvId;
  state.currentPath = normalizedPath;
  state.pageEnteredAt = now;
  state.pageActiveMs = existing?.activeMs || 0;
  state.pageIdleMs = existing?.idleMs || 0;
  saveCurrentPageStats();
  try { sessionStorage.setItem(SESSION_LAST_PATH_KEY, normalizedPath); } catch {}
  markInteraction();

  // If user just pressed F5 refresh on the exact same page, resume existing PageView without counting a new view
  if (isRefreshSamePage) {
    return;
  }

  sendJson(`${API_BASE}/track`, {
    type: 'pageview',
    visitorId: state.visitorId,
    sessionId: state.sessionId,
    pageViewId: pvId,
    prevPageViewId: state.prevPageViewId,
    path: normalizedPath,
    title: title || document.title || normalizedPath,
    userAgentFamily: getUserAgentFamily(),
  });
}

export function trackEvent(name, metadata = {}) {
  if (typeof window === 'undefined' || !name || isAdminPreviewContext()) return;
  if (!state.initialized) initAnalytics();
  ensureActiveSession();
  markInteraction();

  sendJson(`${API_BASE}/track`, {
    type: 'event',
    eventId: genId('evt'),
    name,
    visitorId: state.visitorId,
    sessionId: state.sessionId,
    pagePath: state.currentPath || window.location.pathname || '/',
    metadata,
  });
}

export function endAnalyticsSession() {
  if (!state.initialized || !state.sessionId) return;
  tickEngagement();
  sendJson(
    `${API_BASE}/session/end`,
    {
      sessionId: state.sessionId,
      exitPage: state.currentPath || (typeof window !== 'undefined' ? window.location.pathname : '/'),
      durationMs: state.sessionActiveMs,
      activeTimeMs: state.sessionActiveMs,
      idleTimeMs: state.sessionIdleMs,
    },
    true
  );
}
