import { apiClient } from "./client";
import type {
  LoginRequest,
  MessageResponse,
  RefreshTokenRequest,
  StudentRegisterRequest,
  TokenResponse,
  UserPublic,
} from "../types/auth";

export const authApi = {
  async registerStudent(payload: StudentRegisterRequest): Promise<TokenResponse> {
    const { data } = await apiClient.post<TokenResponse>("/auth/register", payload);
    return data;
  },

  async login(payload: LoginRequest): Promise<TokenResponse> {
    const { data } = await apiClient.post<TokenResponse>("/auth/login", payload);
    return data;
  },

  async refresh(payload: RefreshTokenRequest): Promise<TokenResponse> {
    const { data } = await apiClient.post<TokenResponse>("/auth/refresh", payload);
    return data;
  },

  async logout(payload: RefreshTokenRequest): Promise<MessageResponse> {
    const { data } = await apiClient.post<MessageResponse>("/auth/logout", payload);
    return data;
  },

  async logoutAll(): Promise<MessageResponse> {
    const { data } = await apiClient.post<MessageResponse>("/auth/logout-all");
    return data;
  },

  async getMe(): Promise<UserPublic> {
    const { data } = await apiClient.get<UserPublic>("/auth/me");
    return data;
  },
};
