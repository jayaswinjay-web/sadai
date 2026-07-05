import type { User } from "@/types";

const SESSION_KEY = "rrr_nexus_session";

export function getSession(): User | null {
  if (typeof window === "undefined") return null;
  try { const s = localStorage.getItem(SESSION_KEY); return s ? JSON.parse(s) : null; } catch { return null; }
}

export function setSession(user: User): void {
  localStorage.setItem(SESSION_KEY, JSON.stringify(user));
}

export function clearSession(): void {
  localStorage.removeItem(SESSION_KEY);
}

export async function registerUser(name: string, email: string, password: string, phone?: string, referredBy?: string): Promise<{ success: boolean; error?: string; user?: User }> {
  try {
    const res = await fetch("/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password, phone, referredBy }),
    });
    const data = await res.json();
    if (!res.ok) return { success: false, error: data.error };
    setSession(data.user);
    return { success: true, user: data.user };
  } catch {
    return { success: false, error: "Network error. Please try again." };
  }
}

export async function loginUser(email: string, password: string): Promise<{ success: boolean; error?: string; user?: User }> {
  try {
    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
    const data = await res.json();
    if (!res.ok) return { success: false, error: data.error };
    setSession(data.user);
    return { success: true, user: data.user };
  } catch {
    return { success: false, error: "Network error. Please try again." };
  }
}

export function logoutUser(): void {
  clearSession();
}

export function storeReferralRef(refId: string): void {
  localStorage.setItem("rrr_pending_ref", refId);
}

export function getStoredReferralRef(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem("rrr_pending_ref");
}

export function clearReferralRef(): void {
  localStorage.removeItem("rrr_pending_ref");
}

export function getReferralRewards(): Record<string, number> {
  if (typeof window === "undefined") return {};
  try { return JSON.parse(localStorage.getItem("rrr_nexus_referral_rewards") || "{}"); } catch { return {}; }
}

export function getStoredUsers(): User[] {
  if (typeof window === "undefined") return [];
  try { return JSON.parse(localStorage.getItem("rrr_nexus_users") || "[]"); } catch { return []; }
}
