import { useChatStore } from '@/store/chat-store'

export function useChatExperience() {
  const activeSession = useChatStore((state) => state.activeSession)
  const composerDraft = useChatStore((state) => state.composerDraft)
  const errorMessage = useChatStore((state) => state.errorMessage)
  const isResponding = useChatStore((state) => state.isResponding)
  const setComposerDraft = useChatStore((state) => state.setComposerDraft)
  const applyPromptHint = useChatStore((state) => state.applyPromptHint)
  const clearError = useChatStore((state) => state.clearError)
  const sendMessage = useChatStore((state) => state.sendMessage)

  return {
    activeSession,
    clearError,
    composerDraft,
    errorMessage,
    isResponding,
    setComposerDraft,
    applyPromptHint,
    sendMessage,
  }
}
