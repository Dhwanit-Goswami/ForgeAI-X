import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { authApi } from "../api/authApi";
import {
  getStoredRefreshToken,
  setAccessToken,
  setSessionExpiredHandler,
  setStoredRefreshToken,
} from "../api/client";
import type { LoginRequest, StudentRegisterRequest, TokenResponse, UserPublic } from "../types/auth";
import { AuthContext, type AuthContextValue } from "./authContextValue";

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<UserPublic | null>(null);
  const [isInitializing, setIsInitializing] = useState<boolean>(true);

  const clearSession = useCallback(() => {
    setAccessToken(null);
    setStoredRefreshToken(null);
    setUser(null);
  }, []);

  const applyTokenBundle = useCallback((bundle: TokenResponse): UserPublic => {
    setAccessToken(bundle.access_token);
    setStoredRefreshToken(bundle.refresh_token);
    setUser(bundle.user);
    return bundle.user;
  }, []);

  useEffect(() => {
    setSessionExpiredHandler(clearSession);
    return () => setSessionExpiredHandler(null);
  }, [clearSession]);

  useEffect(() => {
    let active = true;
    async function restoreSession() {
      const refreshToken = getStoredRefreshToken();
      if (!refreshToken) {
        if (active) setIsInitializing(false);
        return;
      }
      try {
        const refreshed = await authApi.refresh({ refresh_token: refreshToken });
        if (active) {
          applyTokenBundle(refreshed);
        }
      } catch {
        if (active) {
          clearSession();
        }
      } finally {
        if (active) setIsInitializing(false);
      }
    }
    void restoreSession();
    return () => {
      active = false;
    };
  }, [applyTokenBundle, clearSession]);

  const login = useCallback(
    async (payload: LoginRequest): Promise<UserPublic> => {
      const bundle = await authApi.login(payload);
      return applyTokenBundle(bundle);
    },
    [applyTokenBundle]
  );

  const registerStudent = useCallback(
    async (payload: StudentRegisterRequest): Promise<UserPublic> => {
      const bundle = await authApi.registerStudent(payload);
      return applyTokenBundle(bundle);
    },
    [applyTokenBundle]
  );

  const logout = useCallback(async () => {
    const refreshToken = getStoredRefreshToken();
    try {
      if (refreshToken) {
        await authApi.logout({ refresh_token: refreshToken });
      }
    } catch {
      // Clear local session regardless of network failure
    } finally {
      clearSession();
    }
  }, [clearSession]);

  const logoutAll = useCallback(async () => {
    try {
      await authApi.logoutAll();
    } catch {
      // Clear local session regardless of network failure
    } finally {
      clearSession();
    }
  }, [clearSession]);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      isAuthenticated: Boolean(user),
      isInitializing,
      login,
      registerStudent,
      logout,
      logoutAll,
    }),
    [user, isInitializing, login, registerStudent, logout, logoutAll]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
