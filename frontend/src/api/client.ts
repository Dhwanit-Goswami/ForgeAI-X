import axios, { AxiosError, InternalAxiosRequestConfig } from "axios";
import type { ApiErrorPayload } from "../types/common";
import type { TokenResponse } from "../types/auth";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "/api/v1";
const REFRESH_STORAGE_KEY = "pr_refresh_token";

let inMemoryAccessToken: string | null = null;
let refreshPromise: Promise<string | null> | null = null;
let onSessionExpiredCallback: (() => void) | null = null;

export function setAccessToken(token: string | null): void {
  inMemoryAccessToken = token;
}

export function getAccessToken(): string | null {
  return inMemoryAccessToken;
}

export function setStoredRefreshToken(token: string | null): void {
  if (token) {
    sessionStorage.setItem(REFRESH_STORAGE_KEY, token);
  } else {
    sessionStorage.removeItem(REFRESH_STORAGE_KEY);
  }
}

export function getStoredRefreshToken(): string | null {
  return sessionStorage.getItem(REFRESH_STORAGE_KEY);
}

export function setSessionExpiredHandler(handler: (() => void) | null): void {
  onSessionExpiredCallback = handler;
}

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 15000,
});

apiClient.interceptors.request.use((config: InternalAxiosRequestConfig) => {
  if (inMemoryAccessToken) {
    config.headers.Authorization = `Bearer ${inMemoryAccessToken}`;
  }
  return config;
});

interface RetryableConfig extends InternalAxiosRequestConfig {
  _retry?: boolean;
}

async function performTokenRefresh(): Promise<string | null> {
  const refreshToken = getStoredRefreshToken();
  if (!refreshToken) return null;

  try {
    const response = await axios.post<TokenResponse>(
      `${API_BASE_URL}/auth/refresh`,
      { refresh_token: refreshToken },
      { headers: { "Content-Type": "application/json" }, timeout: 15000 }
    );
    const { access_token, refresh_token: nextRefresh } = response.data;
    setAccessToken(access_token);
    setStoredRefreshToken(nextRefresh);
    return access_token;
  } catch {
    setAccessToken(null);
    setStoredRefreshToken(null);
    if (onSessionExpiredCallback) {
      onSessionExpiredCallback();
    }
    return null;
  }
}

apiClient.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const originalRequest = error.config as RetryableConfig | undefined;
    const isAuthEndpoint =
      originalRequest?.url?.includes("/auth/login") ||
      originalRequest?.url?.includes("/auth/register") ||
      originalRequest?.url?.includes("/auth/refresh");

    if (error.response?.status === 401 && originalRequest && !originalRequest._retry && !isAuthEndpoint) {
      originalRequest._retry = true;
      if (!refreshPromise) {
        refreshPromise = performTokenRefresh().finally(() => {
          refreshPromise = null;
        });
      }
      const newAccessToken = await refreshPromise;
      if (newAccessToken) {
        originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;
        return apiClient(originalRequest);
      }
    }

    return Promise.reject(error);
  }
);

export function extractApiErrorMessage(err: unknown, fallback = "An unexpected error occurred."): string {
  if (axios.isAxiosError(err)) {
    const data = err.response?.data as ApiErrorPayload | undefined;
    if (data?.error?.message) return data.error.message;
    if (typeof data?.detail === "string") return data.detail;
    if (!err.response) {
      return "Unable to reach the backend server. Please verify the API service is running.";
    }
  }
  if (err instanceof Error && err.message) {
    return err.message;
  }
  return fallback;
}
