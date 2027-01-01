export type AsyncStatus = "idle" | "loading" | "success" | "empty" | "error" | "forbidden";

export interface ApiErrorPayload {
  error?: {
    code?: string;
    message?: string;
    details?: unknown;
  };
  detail?: string;
}

export interface BreadcrumbItem {
  label: string;
  to?: string;
}
