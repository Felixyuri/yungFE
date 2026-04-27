import type { ChatInsight, ChatMessage } from '@/types/chat'

export type SessionStatus = 'completed' | 'in_progress' | 'needs_review'

export interface SessionTimelineItem {
  id: string
  label: string
  detail: string
}

export interface SessionRecord {
  id: string
  title: string
  moduleId: string
  moduleName: string
  status: SessionStatus
  createdAt: string
  updatedAt: string
  summary: string
  excerpt: string
  focus: string
  tags: string[]
  promptHints: string[]
  quickInsights: ChatInsight[]
  messages: ChatMessage[]
  timeline: SessionTimelineItem[]
}
