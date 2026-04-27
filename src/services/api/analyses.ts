import { apiClient } from '@/services/api/client'
import type { AiAnalysis } from '@/types/api'

export const analysesApi = {
  getLatestBySession(sessionId: string) {
    return apiClient.get<AiAnalysis | null>(`/analyses/${sessionId}`)
  },
}
