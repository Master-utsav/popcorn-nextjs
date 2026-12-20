import axios, { type AxiosError, type AxiosInstance } from "axios";

import { env } from "@/config/env";
import type { ApiError, ApiResponse } from "@/types";

/** Pre-configured axios instance for the PopCorn backend. */
export const http: AxiosInstance = axios.create({
  baseURL: env.apiBaseUrl,
  withCredentials: true, // send JSESSIONID cookie (Spring HttpSession)
  timeout: 15_000,
  headers: { "Content-Type": "application/json", Accept: "application/json" },
});

type UnauthorizedHandler = () => void;
let onUnauthorized: UnauthorizedHandler | null = null;

/** Registered by the auth store so the HTTP layer stays decoupled from state. */
export function setUnauthorizedHandler(handler: UnauthorizedHandler | null): void {
  onUnauthorized = handler;
}

/** Converts any thrown value into a predictable `ApiError`. */
export function toApiError(error: unknown): ApiError {
  if (axios.isAxiosError(error)) {
    const err = error as AxiosError<Partial<ApiResponse<unknown>> & { error?: string }>;
    const data = err.response?.data;
    return {
      status: err.response?.status ?? 0,
      message:
        data?.message ||
        data?.error ||
        (err.code === "ERR_NETWORK"
          ? "Unable to reach the server. Is the backend running?"
          : err.message) ||
        "Something went wrong",
      responseType: data?.responseType,
    };
  }
  if (error instanceof Error) return { status: 0, message: error.message };
  return { status: 0, message: "Something went wrong" };
}

http.interceptors.response.use(
  (response) => response,
  (error: unknown) => {
    const apiError = toApiError(error);
    if (apiError.status === 401 && onUnauthorized) onUnauthorized();
    return Promise.reject(apiError);
  },
);

/** Unwraps the `result` field of an `ApiResponse<T>`. */
export async function unwrap<T>(
  request: Promise<{ data: ApiResponse<T> }>,
): Promise<ApiResponse<T>> {
  const { data } = await request;
  return data;
}
