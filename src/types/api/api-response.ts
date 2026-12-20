import type { ResponseType } from "../enums";

/**
 * Mirrors `ApiResponse<T>` record:
 * `record ApiResponse<T>(int status, ResponseType responseType, String message, T result)`
 */
export interface ApiResponse<T> {
  status: number;
  responseType: ResponseType;
  message: string;
  result: T;
}

/** Endpoints that return `ApiResponse<Void>` always have `result: null`. */
export type VoidApiResponse = ApiResponse<null>;

/** Normalized error shape used throughout the frontend. */
export interface ApiError {
  status: number;
  message: string;
  responseType?: ResponseType;
}
