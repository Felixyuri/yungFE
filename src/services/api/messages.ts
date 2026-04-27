import { apiClient } from '@/services/api/client'
import type { ApiListResponse, ApiMessage, CreateMessageRequest } from '@/types/api'

export const messagesApi = {
  create(payload: CreateMessageRequest) {
    return apiClient.post<ApiMessage, CreateMessageRequest>('/messages', payload)
  },
  listBySession(sessionId: string) {
    return apiClient.get<ApiListResponse<ApiMessage>>(`/sessions/${sessionId}/messages`)
  },
}
