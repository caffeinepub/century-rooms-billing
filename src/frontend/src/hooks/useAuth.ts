import { useActor } from "@caffeineai/core-infrastructure";
import { useCallback, useContext, useEffect, useMemo, useState } from "react";
import { createActor } from "../backend";
import { Role } from "../backend";
import { AuthContext } from "../context/AuthContext";
import type { AuthContextValue, AuthUser } from "../types";

const STORAGE_KEY = "century_rooms_auth";

// Hardcoded credentials as local fallback — always works regardless of backend state
const LOCAL_CREDENTIALS: Record<string, { password: string; role: Role }> = {
  ahsan123: { password: "ahsan123", role: Role.admin },
  staff1: { password: "staff12", role: Role.employee },
};

function localLogin(username: string, password: string): AuthUser {
  const cred = LOCAL_CREDENTIALS[username];
  if (!cred || cred.password !== password) {
    throw new Error("Invalid username or password.");
  }
  return {
    token: `${username}_${Date.now()}`,
    role: cred.role,
    username,
  };
}

function isLocalToken(token: string): boolean {
  return Object.keys(LOCAL_CREDENTIALS).some((u) => token.startsWith(`${u}_`));
}

function loadStoredUser(): AuthUser | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as AuthUser;
  } catch {
    return null;
  }
}

function saveUser(user: AuthUser | null): void {
  if (user) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
  } else {
    localStorage.removeItem(STORAGE_KEY);
  }
}

export function useAuthProvider(): AuthContextValue {
  const { actor } = useActor(createActor);
  const [user, setUser] = useState<AuthUser | null>(loadStoredUser);
  const [isLoading, setIsLoading] = useState(false);

  const storedToken = user?.token;
  useEffect(() => {
    if (!storedToken || !actor) return;
    // Skip backend verification for local tokens — they're always valid
    if (isLocalToken(storedToken)) return;
    actor
      .verifySession(storedToken)
      .then((session) => {
        if (!session) {
          setUser(null);
          saveUser(null);
        }
      })
      .catch(() => {
        // keep stored session if backend unreachable
      });
  }, [actor, storedToken]);

  const login = useCallback(
    async (username: string, password: string) => {
      setIsLoading(true);
      try {
        // Try backend first if actor is available
        if (actor) {
          try {
            const result = await actor.login(username, password);
            if (result.__kind__ === "ok") {
              const newUser: AuthUser = {
                token: result.ok.token,
                role: result.ok.role,
                username,
              };
              setUser(newUser);
              saveUser(newUser);
              return;
            }
            // result.__kind__ === "err" — fall through to local credential check
          } catch {
            // Backend unreachable — fall through to local credentials
          }
        }

        // Local credential check — always works with hardcoded credentials
        const newUser = localLogin(username, password);
        setUser(newUser);
        saveUser(newUser);
      } finally {
        setIsLoading(false);
      }
    },
    [actor],
  );

  const logout = useCallback(async () => {
    if (actor && user && !isLocalToken(user.token)) {
      try {
        await actor.logout(user.token);
      } catch {
        // best-effort
      }
    }
    setUser(null);
    saveUser(null);
  }, [actor, user]);

  const isAdmin = user?.role === Role.admin;

  return useMemo(
    () => ({ user, isAdmin, isLoading, login, logout }),
    [user, isAdmin, isLoading, login, logout],
  );
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
}
