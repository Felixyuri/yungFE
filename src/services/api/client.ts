import { tokenStorage } from '@/services/api/token-storage'

export const API_UNAUTHORIZED_EVENT = 'novojung:api-unauthorized'

type QueryValue = string | number | boolean | null | undefined

interface ApiRequestOptions extends Omit<RequestInit, 'body'> {
  auth?: boolean
  body?: unknown
  query?: Record<string, QueryValue>
}

const baseUrl = (import.meta.env.VITE_API_URL ?? 'http://localhost:3000/api').replace(/\/+$/, '')

export class ApiError extends Error {
  status: number
  payload: unknown
  isUnauthorized: boolean

  constructor(message: string, status: number, payload: unknown = null) {
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.payload = payload
    this.isUnauthorized = status === 401
  }
}

function buildUrl(path: string, query?: Record<string, QueryValue>) {
  const normalizedPath = path.startsWith('/') ? path : `/${path}`
  const url = new URL(`${baseUrl}${normalizedPath}`)

  if (query) {
    Object.entries(query).forEach(([key, value]) => {
      if (value !== null && value !== undefined && value !== '') {
        url.searchParams.set(key, String(value))
      }
    })
  }

  return url.toString()
}

async function parseResponse(response: Response) {
  const contentType = response.headers.get('content-type')

  if (contentType?.includes('application/json')) {
    return response.json().catch(() => null)
  }

  const text = await response.text()
  return text || null
}

function getErrorMessage(payload: unknown, fallback: string) {
  if (payload && typeof payload === 'object') {
    const record = payload as Record<string, unknown>

    if (typeof record.message === 'string') {
      return record.message
    }

    if (Array.isArray(record.message)) {
      return record.message.filter(Boolean).join(' ')
    }

    if (typeof record.error === 'string') {
      return record.error
    }
  }

  return fallback
}

async function request<TResponse>(path: string, options: ApiRequestOptions = {}) {
  const { auth = true, body, headers, query, ...init } = options
  const token = tokenStorage.getAccessToken()
  const requestHeaders = new Headers(headers)

  if (!requestHeaders.has('Accept')) {
    requestHeaders.set('Accept', 'application/json')
  }

  if (body !== undefined && !(body instanceof FormData) && !requestHeaders.has('Content-Type')) {
    requestHeaders.set('Content-Type', 'application/json')
  }

  if (auth && token) {
    requestHeaders.set('Authorization', `Bearer ${token}`)
  }

  const response = await fetch(buildUrl(path, query), {
    ...init,
    body: body instanceof FormData ? body : body !== undefined ? JSON.stringify(body) : undefined,
    headers: requestHeaders,
  })
  const payload = await parseResponse(response)

  if (!response.ok) {
    if (response.status === 401) {
      tokenStorage.clearAccessToken()
      window.dispatchEvent(new CustomEvent(API_UNAUTHORIZED_EVENT))
    }

    throw new ApiError(
      getErrorMessage(payload, `Erro ${response.status} ao comunicar com a API.`),
      response.status,
      payload,
    )
  }

  return payload as TResponse
}

export const apiClient = {
  baseUrl,
  get<TResponse>(path: string, options?: ApiRequestOptions) {
    return request<TResponse>(path, { ...options, method: 'GET' })
  },
  post<TResponse, TBody = unknown>(path: string, body?: TBody, options?: ApiRequestOptions) {
    return request<TResponse>(path, { ...options, body, method: 'POST' })
  },
  put<TResponse, TBody = unknown>(path: string, body?: TBody, options?: ApiRequestOptions) {
    return request<TResponse>(path, { ...options, body, method: 'PUT' })
  },
  patch<TResponse, TBody = unknown>(path: string, body?: TBody, options?: ApiRequestOptions) {
    return request<TResponse>(path, { ...options, body, method: 'PATCH' })
  },
  delete<TResponse>(path: string, options?: ApiRequestOptions) {
    return request<TResponse>(path, { ...options, method: 'DELETE' })
  },
}
