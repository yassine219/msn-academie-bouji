/**
 * API Configuration
 */

import { handleMockRequest } from './mock-data';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api';

/**
 * API Error class with structured error details
 */
export class ApiError extends Error {
  constructor(
    public statusCode: number,
    message: string,
    public details?: { errors?: string[] }
  ) {
    super(message);
    this.name = 'ApiError';
  }
}

/**
 * Generic fetch wrapper with error handling and mock fallback when offline
 */
export async function apiFetch<T>(
  endpoint: string,
  options?: RequestInit
): Promise<T> {
  const url = `${API_BASE_URL}${endpoint}`;

  let response: Response;
  try {
    response = await fetch(url, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...options?.headers,
      },
    });
  } catch {
    const method = options?.method || 'GET';
    const parsedBody = options?.body && typeof options.body === 'string' ? JSON.parse(options.body) : undefined;
    return handleMockRequest(endpoint, method, parsedBody) as T;
  }

  if (!response.ok) {
    // Try to extract error details from response body
    try {
      const errorBody = await response.json();
      const errorMessage = errorBody.details?.errors?.join(', ') 
        || errorBody.message 
        || `API Error: ${response.status} ${response.statusText}`;
      throw new ApiError(response.status, errorMessage, errorBody.details);
    } catch (e) {
      // If parsing fails, throw generic error
      if (e instanceof ApiError) throw e;
      throw new ApiError(response.status, `API Error: ${response.status} ${response.statusText}`);
    }
  }

  return response.json();
}

/**
 * POST request wrapper
 */
export async function apiPost<T, D>(endpoint: string, data: D): Promise<T> {
  return apiFetch<T>(endpoint, {
    method: 'POST',
    body: JSON.stringify(data),
  });
}
