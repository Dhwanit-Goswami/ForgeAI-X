import { apiClient } from "./client";

export interface HealthResponse {
  status: string;
  service: string;
  version: string;
  environment: string;
}

export const healthApi = {
  async getHealth(): Promise<HealthResponse> {
    const { data } = await apiClient.get<HealthResponse>("/health");
    return data;
  },
};
