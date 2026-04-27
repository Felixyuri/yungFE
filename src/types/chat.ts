import type { SessionStatus } from '@/types/sessions'

export type MessageRole = 'user' | 'assistant'
export type InsightSignal = 'high' | 'medium' | 'emerging'

export interface ChatSection {
  id: string
  title: string
  body: string
}

export interface ChatInsight {
  id: string
  title: string
  detail: string
  signal: InsightSignal
}

export interface ChatMessage {
  id: string
  role: MessageRole
  content: string
  createdAt: string
  mood?: string
  sections?: ChatSection[]
}

export interface ChatSessionSnapshot {
  id: string
  title: string
  moduleId: string
  status: SessionStatus
  summary: string
  promptHints: string[]
  quickInsights: ChatInsight[]
  messages: ChatMessage[]
  updatedAt: string
}
