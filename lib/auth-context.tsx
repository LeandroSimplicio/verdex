"use client";

import { createContext, useContext, useEffect, useState, useCallback } from "react";
import { insforge } from "./insforge";

interface User {
  id: string;
  email: string;
  name?: string;
  avatar_url?: string;
}

interface AuthContextType {
  user: User | null;
  loading: boolean;
  signOut: () => Promise<void>;
  refreshUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  loading: true,
  signOut: async () => {},
  refreshUser: async () => {},
});

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<AuthContextType>({ user: null, loading: true, signOut: async () => {}, refreshUser: async () => {} });

  const signOut = useCallback(async () => {
    await insforge.auth.signOut();
    setState((prev) => ({ ...prev, user: null, loading: false }));
  }, []);

  const hydrate = useCallback(async () => {
    const { data, error } = await insforge.auth.getCurrentUser();
    if (error || !data?.user) {
      setState((prev) => ({ ...prev, user: null, loading: false }));
      return;
    }
    setState({
      user: {
        id: data.user.id,
        email: data.user.email ?? "",
        name: data.user.profile?.name ?? undefined,
        avatar_url: data.user.profile?.avatar_url ?? undefined,
      },
      loading: false,
      signOut,
      refreshUser: hydrate,
    });
  }, [signOut]);

  useEffect(() => {
    let cancelled = false;
    async function init() {
      await hydrate();
      if (cancelled) return;
    }
    init();
    return () => {
      cancelled = true;
    };
  }, [hydrate]);

  return <AuthContext.Provider value={state}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}
