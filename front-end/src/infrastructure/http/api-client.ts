const DEFAULT_API_URL = 'http://localhost:3344'

export function getApiBaseUrl(): string {
  const fromEnv = import.meta.env.VITE_API_URL
  return (fromEnv && fromEnv.length > 0 ? fromEnv : DEFAULT_API_URL).replace(
    /\/$/,
    '',
  )
}

export class ApiError extends Error {
  constructor(
    message: string,
    readonly status: number,
    readonly body?: unknown,
  ) {
    super(message)
    this.name = 'ApiError'
  }
}

export async function apiRequest<T>(
  path: string,
  init?: RequestInit,
): Promise<T> {
  const url = `${getApiBaseUrl()}${path.startsWith('/') ? path : `/${path}`}`
  const headers = new Headers(init?.headers)

  if (
    init?.body != null &&
    init.body !== '' &&
    !headers.has('Content-Type')
  ) {
    headers.set('Content-Type', 'application/json')
  }

  const response = await fetch(url, {
    ...init,
    headers,
  })

  if (response.status === 204) {
    return undefined as T
  }

  const text = await response.text()
  const data = text ? (JSON.parse(text) as unknown) : undefined

  if (!response.ok) {
    const message =
      typeof data === 'object' &&
      data !== null &&
      'message' in data &&
      typeof (data as { message: unknown }).message === 'string'
        ? (data as { message: string }).message
        : `Request failed (${response.status})`
    throw new ApiError(message, response.status, data)
  }

  return data as T
}
