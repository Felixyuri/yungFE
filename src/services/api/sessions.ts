import { apiClient } from '@/services/api/client'
import type { ApiListResponse, ApiSession, CreateSessionRequest } from '@/types/api'

export interface ListSessionsParams {
  page?: number
  limit?: number
}

export const sessionsApi = {
  list(params: ListSessionsParams = { page: 1, limit: 20 }) {
    return apiClient.get<ApiListResponse<ApiSession>>('/sessions', {
      query: {
        limit: params.limit,
        page: params.page,
      },
    })
  },
  getById(sessionId: string) {
    return apiClient.get<ApiSession>(`/sessions/${sessionId}`)
  },
  create(payload: CreateSessionRequest = {}) {
    return apiClient.post<ApiSession, CreateSessionRequest>('/sessions', payload)
  },
}
