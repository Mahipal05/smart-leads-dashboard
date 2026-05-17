import type { Dispatch, PropsWithChildren, SetStateAction } from "react";
import { createContext, useEffect, useState } from "react";

import { authApi } from "../lib/api";
import { clearStoredSession, getStoredSession, setStoredSession } from "../lib/storage";
import type { AuthPayload, LoginFormValues, RegisterFormValues, User } from "../types";

type AuthContextValue = {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isInitializing: boolean;
  login: (values: LoginFormValues) => Promise<void>;
  register: (values: RegisterFormValues) => Promise<void>;
  logout: () => void;
};

export const AuthContext = createContext<AuthContextValue | null>(null);

const updateSessionState = (
  setSession: Dispatch<SetStateAction<AuthPayload | null>>,
  session: AuthPayload | null
) => {
  setSession(session);

  if (session) {
    setStoredSession(session);
  } else {
    clearStoredSession();
  }
};

export const AuthProvider = ({ children }: PropsWithChildren) => {
  const [session, setSession] = useState<AuthPayload | null>(getStoredSession());
  const [isInitializing, setIsInitializing] = useState(true);

  useEffect(() => {
    const bootstrapSession = async () => {
      const storedSession = getStoredSession();

      if (!storedSession) {
        setIsInitializing(false);
        return;
      }

      try {
        const user = await authApi.getCurrentUser();
        const nextSession = {
          token: storedSession.token,
          user
        };

        updateSessionState(setSession, nextSession);
      } catch {
        updateSessionState(setSession, null);
      } finally {
        setIsInitializing(false);
      }
    };

    void bootstrapSession();
  }, []);

  const login = async (values: LoginFormValues) => {
    const nextSession = await authApi.login(values);
    updateSessionState(setSession, nextSession);
  };

  const register = async (values: RegisterFormValues) => {
    const nextSession = await authApi.register(values);
    updateSessionState(setSession, nextSession);
  };

  const logout = () => {
    updateSessionState(setSession, null);
  };

  return (
    <AuthContext.Provider
      value={{
        user: session?.user ?? null,
        token: session?.token ?? null,
        isAuthenticated: Boolean(session?.token),
        isInitializing,
        login,
        register,
        logout
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
