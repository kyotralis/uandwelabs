/**
 * API Service for connecting the frontend to the Node.js + Express + Neo4j backend
 * Uses HttpOnly session cookies (credentials: 'include') with no localStorage token/user storage.
 */

const API_BASE =
  import.meta.env.VITE_API_URL
    ? `${import.meta.env.VITE_API_URL.replace(/\/+$/, '')}/api`
    : (import.meta.env.VITE_API_BASE || '/api');

/**
 * Safely parse HTTP response and handle 502 / non-JSON responses gracefully
 */
async function parseResponse(res, defaultError = 'Request failed') {
  let data = null;
  try {
    const text = await res.text();
    data = text ? JSON.parse(text) : null;
  } catch {
    data = null;
  }

  if (!res.ok) {
    if (res.status === 502 || res.status === 503 || res.status === 504) {
      throw new Error(
        'Backend server is not running on port 5001 (502 Bad Gateway). Please run "npm run dev:backend" in your terminal.'
      );
    }
    const err = new Error(data?.message || `${defaultError} (${res.status})`);
    err.status = res.status;
    err.accountNotFound = Boolean(data?.accountNotFound);
    err.accountAlreadyExists = Boolean(data?.accountAlreadyExists);
    err.isGoogleAccount = Boolean(data?.isGoogleAccount);
    throw err;
  }

  return data || {};
}

export const authApi = {
  /**
   * Login user (sets HttpOnly session cookie)
   */
  async login(email, password, product = 'ananda') {
    const res = await fetch(`${API_BASE}/auth/login`, {
      method: 'POST',
      credentials: 'include',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password, product }),
    });
    return parseResponse(res, 'Login failed');
  },

  /**
   * Register new user (sets HttpOnly session cookie)
   */
  async register(name, email, password, product = 'ananda') {
    const res = await fetch(`${API_BASE}/auth/register`, {
      method: 'POST',
      credentials: 'include',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, password, product }),
    });
    return parseResponse(res, 'Registration failed');
  },

  /**
   * Google OAuth Login / Verify with Backend & Neo4j
   */
  async googleLogin(credentialPayload) {
    const res = await fetch(`${API_BASE}/auth/google`, {
      method: 'POST',
      credentials: 'include',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(
        typeof credentialPayload === 'string'
          ? { credential: credentialPayload }
          : credentialPayload
      ),
    });
    return parseResponse(res, 'Google authorization failed');
  },

  /**
   * Verify 6-digit OTP code sent after Google Sign In (sets HttpOnly session cookie)
   */
  async verifyOtp(email, otp, product = 'ananda') {
    const res = await fetch(`${API_BASE}/auth/verify-otp`, {
      method: 'POST',
      credentials: 'include',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, otp, product }),
    });
    return parseResponse(res, 'OTP verification failed');
  },

  /**
   * Resend 6-digit OTP code to user email
   */
  async resendOtp(email) {
    const res = await fetch(`${API_BASE}/auth/resend-otp`, {
      method: 'POST',
      credentials: 'include',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email }),
    });
    return parseResponse(res, 'Failed to resend code');
  },

  /**
   * Request 6-digit OTP to reset password
   */
  async forgotPassword(email) {
    const res = await fetch(`${API_BASE}/auth/forgot-password`, {
      method: 'POST',
      credentials: 'include',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email }),
    });
    return parseResponse(res, 'Failed to send reset code');
  },

  /**
   * Verify OTP and set new password
   */
  async resetPassword(email, otp, newPassword) {
    const res = await fetch(`${API_BASE}/auth/reset-password`, {
      method: 'POST',
      credentials: 'include',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, otp, newPassword }),
    });
    return parseResponse(res, 'Failed to reset password');
  },

  /**
   * Get current authenticated user from HttpOnly cookie session
   */
  async getMe() {
    try {
      const res = await fetch(`${API_BASE}/auth/me`, {
        credentials: 'include',
        cache: 'no-store',
      });
      if (!res.ok) return null;
      const data = await parseResponse(res, 'Failed to fetch user');
      return data.user || null;
    } catch {
      return null;
    }
  },

  /**
   * Persist active product switch in Neo4j
   */
  async switchProduct(product) {
    try {
      const res = await fetch(`${API_BASE}/auth/switch-product`, {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ product }),
      });
      if (!res.ok) return null;
      const data = await parseResponse(res, 'Failed to switch product');
      return data.user || null;
    } catch {
      return null;
    }
  },

  /**
   * Logout (clears HttpOnly session cookie on backend)
   */
  async logout() {
    try {
      await fetch(`${API_BASE}/auth/logout`, {
        method: 'POST',
        credentials: 'include',
      });
    } catch {
      // ignore
    }
  },
};

export const contactApi = {
  /**
   * Sends homepage contact inquiry directly via backend SMTP to recruit@uandwelabs.com
   */
  async sendInquiry({ name, email, message }) {
    const res = await fetch(`${API_BASE}/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, message }),
    });
    return parseResponse(res, 'Failed to send inquiry');
  },
};
