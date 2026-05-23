/**
 * Extracts a human-readable error message from an Axios error (or any error).
 * Replaces the repeated inline pattern:
 *   err?.response?.data?.message || err?.message || 'fallback'
 */
export const getApiError = (err: any, fallback = "An error occurred."): string =>
  err?.response?.data?.message || err?.message || fallback;
