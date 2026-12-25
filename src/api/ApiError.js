const NETWORK_MESSAGE = 'Unable to reach the server. Check your connection and try again.';
const FALLBACK_MESSAGE = 'Something went wrong. Please try again.';

/** The single error shape the UI has to handle. */
export class ApiError extends Error {
  constructor(message, status = 0) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }
}

/** Keeps the backend's message, so validation text reaches the user unchanged. */
export function toApiError(error) {
  if (error instanceof ApiError) return error;
  const { response } = error;
  if (!response) return new ApiError(NETWORK_MESSAGE);
  return new ApiError(response.data?.error?.message ?? FALLBACK_MESSAGE, response.status);
}
