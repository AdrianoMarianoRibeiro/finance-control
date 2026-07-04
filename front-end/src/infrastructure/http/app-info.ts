import { apiRequest } from "./api-client";

export type AppInfo = {
  name: string;
  version: string;
  version_label: string;
};

export async function fetchAppInfo(): Promise<AppInfo> {
  return apiRequest<AppInfo>("/v1/app/info");
}
