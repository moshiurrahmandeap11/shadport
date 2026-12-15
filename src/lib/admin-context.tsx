"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { clientEnv } from "./env";

interface AdminUser {
  email: string;
  token: string;
}

interface AdminContextType {
  admin: AdminUser | null;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  isLoading: boolean;
  attempts: number;
  isLocked: boolean;
  lockoutTimeLeft: number;
}

const AdminContext = createContext<AdminContextType | undefined>(undefined);

const API_BASE = clientEnv.API_BASE_URL;
const MAX_ATTEMPTS = 5;
const LOCKOUT_DURATION = 5 * 60 * 1000; // 5 minutes
const SESSION_STORAGE_KEY = "admin_session";

/**
 * Returns Authorization headers for authenticated admin API requests.
 */
export function getAdminAuthHeaders(): HeadersInit {
  if (typeof window === "undefined") return {};
  try {
    const stored = localStorage.getItem(SESSION_STORAGE_KEY);
    if (!stored) return {};
    const session = JSON.parse(stored) as Partial<AdminUser>;
    if (session?.token) {
      return { Authorization: `Bearer ${session.token}` };
    }
  } catch {
    // Ignore malformed storage
  }
  return {};
}

export function AdminProvider({ children }: { children: ReactNode }) {
  const [admin, setAdmin] = useState<AdminUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [attempts, setAttempts] = useState(0);
  const [isLocked, setIsLocked] = useState(false);
  const [lockoutTimeLeft, setLockoutTimeLeft] = useState(0);

  // Check for existing session and lockout on mount
  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    let cancelled = false;

    const init = async () => {
      // Check lockout
      const lockoutUntil = localStorage.getItem("admin_lockout_until");
      if (lockoutUntil) {
        const until = parseInt(lockoutUntil, 10);
        const now = Date.now();
        if (until > now) {
          setIsLocked(true);
          setLockoutTimeLeft(Math.ceil((until - now) / 1000));
        } else {
          localStorage.removeItem("admin_lockout_until");
          localStorage.removeItem("admin_attempts");
        }
      }

      // Check stored attempts
      const storedAttempts = localStorage.getItem("admin_attempts");
      if (storedAttempts) {
        setAttempts(parseInt(storedAttempts, 10));
      }

      // Verify stored JWT session against backend
      const stored = localStorage.getItem(SESSION_STORAGE_KEY);
      if (stored) {
        try {
          const session = JSON.parse(stored) as AdminUser;
          if (session?.token) {
            const res = await fetch(`${API_BASE}/auth/verify`, {
              headers: { Authorization: `Bearer ${session.token}` },
            });
            if (!cancelled) {
              if (res.ok) {
                setAdmin(session);
              } else {
                localStorage.removeItem(SESSION_STORAGE_KEY);
              }
            }
          } else {
            localStorage.removeItem(SESSION_STORAGE_KEY);
          }
        } catch {
          if (!cancelled) {
            localStorage.removeItem(SESSION_STORAGE_KEY);
          }
        }
      }

      if (!cancelled) {
        setIsLoading(false);
      }
    };

    init();

    return () => {
      cancelled = true;
    };
  }, []);

  // Countdown timer for lockout
  useEffect(() => {
    if (!isLocked || lockoutTimeLeft <= 0) return;

    const timer = setInterval(() => {
      setLockoutTimeLeft((prev) => {
        if (prev <= 1) {
          setIsLocked(false);
          localStorage.removeItem("admin_lockout_until");
          localStorage.removeItem("admin_attempts");
          setAttempts(0);
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isLocked, lockoutTimeLeft]);

  const login = async (email: string, password: string): Promise<boolean> => {
    if (isLocked) return false;

    try {
      const res = await fetch(`${API_BASE}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      if (res.ok) {
        const json = await res.json();
        const session: AdminUser = {
          email: json.data.email,
          token: json.data.token,
        };
        if (typeof window !== "undefined") {
          localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(session));
          localStorage.removeItem("admin_attempts");
          localStorage.removeItem("admin_lockout_until");
        }
        setAdmin(session);
        setAttempts(0);
        setIsLocked(false);
        return true;
      }
    } catch {
      // Network error handled as failed login
    }

    // Increment attempts
    const newAttempts = attempts + 1;
    setAttempts(newAttempts);
    if (typeof window !== "undefined") {
      localStorage.setItem("admin_attempts", newAttempts.toString());
    }

    // Lockout after max attempts
    if (newAttempts >= MAX_ATTEMPTS) {
      const lockoutUntil = Date.now() + LOCKOUT_DURATION;
      setIsLocked(true);
      setLockoutTimeLeft(LOCKOUT_DURATION / 1000);
      if (typeof window !== "undefined") {
        localStorage.setItem("admin_lockout_until", lockoutUntil.toString());
      }
    }

    return false;
  };

  const logout = () => {
    if (typeof window !== "undefined") {
      localStorage.removeItem(SESSION_STORAGE_KEY);
    }
    setAdmin(null);
  };

  return (
    <AdminContext.Provider
      value={{ admin, login, logout, isLoading, attempts, isLocked, lockoutTimeLeft }}
    >
      {children}
    </AdminContext.Provider>
  );
}

export function useAdmin() {
  const context = useContext(AdminContext);
  if (!context) {
    throw new Error("useAdmin must be used within an AdminProvider");
  }
  return context;
}
