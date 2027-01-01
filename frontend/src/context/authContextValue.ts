import { createContext } from "react";
import type { LoginRequest, StudentRegisterRequest, UserPublic } from "../types/auth";

export interface AuthContextValue {
  user: UserPublic | null;
  isAuthenticated: boolean;
  isInitializing: boolean;
  login: (payload: LoginRequest) => Promise<UserPublic>;
  registerStudent: (payload: StudentRegisterRequest) => Promise<UserPublic>;
  logout: () => Promise<void>;
  logoutAll: () => Promise<void>;
}

export const AuthContext = createContext<AuthContextValue | undefined>(undefined);
