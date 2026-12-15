/**
 * Mock authentication service boundary for Phase 1.
 * Will be replaced by FastAPI JWT/session endpoints in Phase 2.
 */

import { DEFAULT_MOCK_USER } from '../data/mockUser';

const AUTH_STORAGE_KEY = 'prepforge_mock_user';

function simulateDelay(ms = 220) {
  return new Promise((resolve) => window.setTimeout(resolve, ms));
}

export async function getCurrentUser() {
  try {
    const raw = window.localStorage.getItem(AUTH_STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export async function login({ email, password }) {
  await simulateDelay();
  if (!email || !password) {
    throw new Error('Email and password are required.');
  }

  const user = {
    ...DEFAULT_MOCK_USER,
    email: email.trim(),
    name: email.includes('alex.chen')
      ? DEFAULT_MOCK_USER.name
      : email.split('@')[0].replace(/[._-]/g, ' '),
  };

  window.localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(user));
  return { user };
}

export async function loginDemoUser() {
  await simulateDelay(150);
  window.localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(DEFAULT_MOCK_USER));
  return { user: DEFAULT_MOCK_USER };
}

export async function register({ name, email, targetTrack = 'frontend-engineer' }) {
  await simulateDelay();
  const user = {
    id: `usr-${Date.now()}`,
    name: name.trim(),
    email: email.trim(),
    targetTrack,
    targetRole: 'Software Engineer',
    createdAt: new Date().toISOString(),
  };

  window.localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(user));
  return { user };
}

export async function logout() {
  await simulateDelay(100);
  window.localStorage.removeItem(AUTH_STORAGE_KEY);
  return { ok: true };
}
