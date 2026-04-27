export type ModuleType = 'JUNG' | 'NUMEROLOGY' | 'MAYA_CALENDAR' | 'BEHAVIOR_PROFILE'

export type ApiMessageRole = 'SYSTEM' | 'USER' | 'ASSISTANT'

export interface ApiUser {
  id: string
  name: string
  email: string
  createdAt: string
  updatedAt: string
}

export interface LoginRequest {
  email: string
  password: string
}

export interface RegisterRequest extends LoginRequest {
  name: string
}

export interface AuthResponse {
  accessToken: string
  user: ApiUser
}

export interface AiChatRequest {
  sessionId?: string
  moduleType: ModuleType
  prePrompt?: string
  message: string
}

export interface AiAnalysis {
  summary: string
  centralReading: string
  perceivedPattern: string
  innerConflict: string
  attentionPoint: string
  availableStrength: string
  keyQuestion: string
  nextDirection: string
}

export interface ApiMessage {
  id: string
  sessionId: string
  role: ApiMessageRole
  content: string
  metadataJson?: Record<string, unknown> | null
  createdAt: string
}

export interface AiChatResponse {
  sessionId: string
  prePrompt: string | null
  message: ApiMessage
  analysis?: AiAnalysis | null
}

export interface ApiSession {
  id: string
  title?: string | null
  moduleType?: ModuleType | null
  moduleId?: string | null
  moduleName?: string | null
  status?: string | null
  summary?: string | null
  excerpt?: string | null
  focus?: string | null
  tags?: string[] | null
  promptHints?: string[] | null
  quickInsights?: unknown[] | null
  timeline?: unknown[] | null
  messages?: ApiMessage[] | null
  analysis?: AiAnalysis | null
  metadataJson?: Record<string, unknown> | null
  createdAt: string
  updatedAt: string
}

export interface CreateSessionRequest {
  moduleType?: ModuleType
  title?: string
  prePrompt?: string
  metadataJson?: Record<string, unknown>
}

export interface CreateMessageRequest {
  sessionId: string
  role: ApiMessageRole
  content: string
  metadataJson?: Record<string, unknown>
}

export interface ModuleConfig {
  id?: string
  moduleType: ModuleType
  name?: string | null
  description?: string | null
  prePrompt?: string | null
  systemPrompt?: string | null
  outputContract?: string | null
  isActive?: boolean | null
  active?: boolean | null
  metadataJson?: Record<string, unknown> | null
  createdAt?: string
  updatedAt?: string
}

export interface PaginatedApiResponse<T> {
  data?: T[]
  items?: T[]
  results?: T[]
  total?: number
  page?: number
  limit?: number
}

export type ApiListResponse<T> = T[] | PaginatedApiResponse<T>
