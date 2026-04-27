import { create } from 'zustand'

import { queryClient } from '@/lib/query-client'
import { DEFAULT_JUNG_PRE_PROMPT, applyAiResponseToSession, getJungPrePrompt, unwrapApiList } from '@/services/api/adapters'
import { aiApi } from '@/services/api/ai'
import { ApiError } from '@/services/api/client'
import { modulesConfigApi } from '@/services/api/modules-config'
import type { SessionRecord } from '@/types/sessions'

function createFallbackSession(): SessionRecord {
  return {
    id: 'local-jung-session',
    title: 'Sessao ativa',
    moduleId: 'jung',
    moduleName: 'Jung',
    status: 'in_progress',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    summary: 'Sessao inicial pronta para receber novas reflexoes.',
    excerpt: 'Sessao iniciada.',
    focus: 'Observacao simbolica',
    tags: ['Jung'],
    promptHints: [
      'O que esta pedindo compreensao agora?',
      'Qual conflito voce sente repetir?',
      'Que parte sua parece mais silenciosa neste momento?',
    ],
    quickInsights: [],
    messages: [],
    timeline: [],
  }
}

async function resolveJungPrePrompt() {
  try {
    const response = await modulesConfigApi.list()
    return getJungPrePrompt(unwrapApiList(response))
  } catch {
    return DEFAULT_JUNG_PRE_PROMPT
  }
}

function getChatErrorMessage(error: unknown) {
  if (error instanceof ApiError) {
    if (error.isUnauthorized) {
      return 'Sua sessao expirou. Faca login novamente para continuar.'
    }

    return error.message
  }

  return 'Nao foi possivel gerar a analise agora.'
}

interface ChatStoreState {
  activeSession: SessionRecord
  apiSessionId: string | null
  composerDraft: string
  errorMessage: string | null
  isResponding: boolean
  clearError: () => void
  setComposerDraft: (value: string) => void
  applyPromptHint: (value: string) => void
  sendMessage: (input: string) => Promise<void>
}

const initialSession = createFallbackSession()

export const useChatStore = create<ChatStoreState>((set, get) => ({
  activeSession: initialSession,
  apiSessionId: null,
  composerDraft: '',
  errorMessage: null,
  isResponding: false,
  clearError: () => set({ errorMessage: null }),
  setComposerDraft: (value) => set({ composerDraft: value }),
  applyPromptHint: (value) =>
    set((state) => ({
      composerDraft: state.composerDraft ? `${state.composerDraft.trim()}\n${value}` : value,
    })),
  async sendMessage(input) {
    const trimmedInput = input.trim()

    if (!trimmedInput || get().isResponding) {
      return
    }

    const userMessage = {
      id: `user-${crypto.randomUUID()}`,
      role: 'user' as const,
      content: trimmedInput,
      createdAt: new Date().toISOString(),
    }

    set((state) => ({
      composerDraft: '',
      errorMessage: null,
      isResponding: true,
      activeSession: {
        ...state.activeSession,
        excerpt: trimmedInput,
        messages: [...state.activeSession.messages, userMessage],
        updatedAt: new Date().toISOString(),
      },
    }))

    try {
      const apiSessionId = get().apiSessionId
      const response = await aiApi.chat(
        apiSessionId
          ? {
              message: trimmedInput,
              moduleType: 'JUNG',
              sessionId: apiSessionId,
            }
          : {
              message: trimmedInput,
              moduleType: 'JUNG',
              prePrompt: await resolveJungPrePrompt(),
            },
      )

      const nextSession = applyAiResponseToSession(get().activeSession, userMessage, response)

      set({
        activeSession: nextSession,
        apiSessionId: response.sessionId,
        isResponding: false,
      })

      void queryClient.invalidateQueries({ queryKey: ['sessions'] })
      void queryClient.invalidateQueries({ queryKey: ['dashboard-overview'] })
    } catch (error) {
      set({
        errorMessage: getChatErrorMessage(error),
        isResponding: false,
      })
    }
  },
}))
