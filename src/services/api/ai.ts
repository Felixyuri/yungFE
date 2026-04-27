import { apiClient } from '@/services/api/client'
import type { AiChatRequest, AiChatResponse } from '@/types/api'

export const aiApi = {
  chat(payload: AiChatRequest) {
    return apiClient.post<AiChatResponse, AiChatRequest>('/ai/chat', payload)
  },
}
