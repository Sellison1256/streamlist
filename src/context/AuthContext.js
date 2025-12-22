import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';

const AUTH_KEY = 'streamlist_auth_v1';

function safeParse(json, fallback) {
  try {
    const v = JSON.parse(json);
    return v ?? fallback;
  } catch {
    return fallback;
  }
}

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const stored = safeParse(localStorage.getItem(AUTH_KEY), null);
    if (stored?.email) setUser(stored);
  }, []);

  const api = useMemo(() => {
    const login = (profile) => {
      const next = {
        name: profile?.name || 'User',
        email: profile?.email || 'user@example.com',
        provider: profile?.provider || 'oauth',
        loggedInAt: new Date().toISOString(),
      };
      localStorage.setItem(AUTH_KEY, JSON.stringify(next));
      setUser(next);
    };

    const logout = () => {
      localStorage.removeItem(AUTH_KEY);
      setUser(null);
    };

    return {
      user,
      isAuthenticated: !!user,
      login,
      logout,
    };
  }, [user]);

  return <AuthContext.Provider value={api}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
