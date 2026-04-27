import { useQuery } from '@tanstack/react-query'

import { apiSessionToSessionRecord, unwrapApiList } from '@/services/api/adapters'
import { ApiError } from '@/services/api/client'
import { analysesApi } from '@/services/api/analyses'
import { messagesApi } from '@/services/api/messages'
import { sessionsApi } from '@/services/api/sessions'
import type { AiAnalysis, ApiMessage } from '@/types/api'

async function getOptionalAnalysis(sessionId: string) {
  try {
    return await analysesApi.getLatestBySession(sessionId)
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) {
      return null
    }

    throw error
  }
}

async function getOptionalMessages(sessionId: string) {
  try {
    const response = await messagesApi.listBySession(sessionId)
    return unwrapApiList(response)
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) {
      return []
    }

    throw error
  }
}

export function useSessionHistory() {
  return useQuery({
    queryKey: ['sessions'],
    queryFn: async () => {
      const response = await sessionsApi.list({ page: 1, limit: 20 })
      return unwrapApiList(response)
        .map((session) => apiSessionToSessionRecord(session))
        .sort((first, second) => new Date(second.updatedAt).getTime() - new Date(first.updatedAt).getTime())
    },
  })
}

export function useSessionDetail(sessionId: string | undefined) {
  return useQuery({
    queryKey: ['sessions', sessionId],
    queryFn: async () => {
      const resolvedSessionId = sessionId ?? ''
      const [session, messages, analysis] = await Promise.all([
        sessionsApi.getById(resolvedSessionId),
        getOptionalMessages(resolvedSessionId) as Promise<ApiMessage[]>,
        getOptionalAnalysis(resolvedSessionId) as Promise<AiAnalysis | null>,
      ])

      return apiSessionToSessionRecord(session, messages, analysis)
    },
    enabled: Boolean(sessionId),
  })
}
