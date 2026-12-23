import type { AdminSession, AdminUser } from "@/lib/types";
import { endpoints, IS_BACKEND } from "./config";
import { ApiError, request } from "./http";

const SESSION_KEY = "sandeshbharat.admin.session.v1";

type LoginResponse = {
  token?: string;
  accessToken?: string;
  user?: Partial<AdminUser>;
  name?: string;
  username?: string;
  email?: string;
};

const listeners = new Set<() => void>();

function emit() {
  listeners.forEach((listener) => listener());
}

/** Subscribe to session changes (sign in/out in this tab, or another tab writing localStorage). */
export function subscribeSession(listener: () => void) {
  listeners.add(listener);
  window.addEventListener("storage", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}

/** Raw stored session string — stable snapshot for useSyncExternalStore. */
export function getSessionRaw(): string | null {
  if (typeof window === "undefined") return null;
  try {
    return window.localStorage.getItem(SESSION_KEY);
  } catch {
    return null;
  }
}

export function parseSession(raw: string | null): AdminSession | null {
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw) as AdminSession;
    return parsed?.token && parsed?.user ? parsed : null;
  } catch {
    return null;
  }
}

export function getSession(): AdminSession | null {
  return parseSession(getSessionRaw());
}

function saveSession(session: AdminSession) {
  window.localStorage.setItem(SESSION_KEY, JSON.stringify(session));
  emit();
}

export function clearSession() {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(SESSION_KEY);
  emit();
}

/**
 * Signs in an admin user with a username and password.
 * Backend mode: POST /api/admin/auth/login  { username, password } → { token, user: { name, username } }.
 * Preview mode: accepts any non-empty username and a password of 4+ characters so the UI can be reviewed.
 */
export async function login(username: string, password: string): Promise<AdminSession> {
  const cleanUsername = username.trim();
  if (cleanUsername.length < 3) {
    throw new ApiError(422, "Enter your username.");
  }
  if (password.length < 4) {
    throw new ApiError(422, "Enter your password.");
  }

  if (!IS_BACKEND) {
    const session: AdminSession = { token: "local-preview", user: { name: cleanUsername, username: cleanUsername } };
    saveSession(session);
    return session;
  }

  const data = await request<LoginResponse>(endpoints.login, { method: "POST", body: { username: cleanUsername, password } });
  const token = data.token ?? data.accessToken;
  if (!token) throw new ApiError(500, "The backend did not return an access token.");
  const backendUser = data.user ?? {};
  const finalUsername = backendUser.username ?? data.username ?? cleanUsername;
  const session: AdminSession = {
    token,
    user: {
      name: backendUser.name ?? data.name ?? finalUsername,
      username: finalUsername,
      email: backendUser.email ?? data.email,
    },
  };
  saveSession(session);
  return session;
}

export function logout() {
  clearSession();
}
