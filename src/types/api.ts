export type ApiMeta = {
  requestId?: string;
  version?: "v1";
  page?: number;
  pageSize?: number;
  total?: number;
};

export type ApiError = {
  code: string;
  message: string;
  details?: unknown;
};

export type ApiSuccessResponse<T> = {
  data: T;
  meta: ApiMeta;
  error: null;
};

export type ApiErrorResponse = {
  data: null;
  meta: ApiMeta;
  error: ApiError;
};

export type ApiResponse<T> = ApiSuccessResponse<T> | ApiErrorResponse;
