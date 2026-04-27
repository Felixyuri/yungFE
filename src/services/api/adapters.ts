import type { PrePromptConfig } from '@/types/admin'
import type { AiAnalysis, AiChatResponse, ApiListResponse, ApiMessage, ApiSession, ApiUser, ModuleConfig, ModuleType } from '@/types/api'
import type { ChatInsight, ChatMessage, ChatSection } from '@/types/chat'
import type { DashboardOverview } from '@/types/dashboard'
import type { ModuleStatus, PlatformModule } from '@/types/modules'
import type { SessionRecord, SessionStatus, SessionTimelineItem } from '@/types/sessions'
import type { SettingsData } from '@/types/settings'

export const DEFAULT_JUNG_PRE_PROMPT =
  'Considere simbolismo junguiano, sombra, persona, tensao psiquica e linguagem cuidadosa. Responda em portugues do Brasil.'

const modulePresentation: Record<
  ModuleType,
  {
    accent: string
    accentSoft: string
    category: string
    description: string
    name: string
    readiness: string
    route?: string
    shortName: string
    status: ModuleStatus
    summaryPoints: string[]
  }
> = {
  JUNG: {
    accent: '#8b7dff',
    accentSoft: 'rgba(82, 54, 164, 0.38)',
    category: 'Analise profunda',
    description: 'Conversacao analitica com leitura simbolica, tensoes psiquicas e sintese orientada por arquetipos.',
    name: 'Jung',
    readiness: 'Piloto funcional',
    route: '/chat',
    shortName: 'Core',
    status: 'active',
    summaryPoints: [
      'Mapa entre persona, sombra e tensao atual',
      'Resposta estruturada para leitura confortavel',
      'Sessoes prontas para historico e continuidade',
    ],
  },
  NUMEROLOGY: {
    accent: '#53c2ff',
    accentSoft: 'rgba(27, 94, 132, 0.3)',
    category: 'Sistema interpretativo',
    description: 'Leitura de ciclos, assinatura vibracional e padroes recorrentes para complementar a analise narrativa.',
    name: 'Numerologia Cabalistica',
    readiness: 'Roadmap',
    shortName: 'Preview',
    status: 'preview',
    summaryPoints: [
      'Mapeamento de nome, data e frequencia pessoal',
      'Camada de leitura comparavel entre ciclos',
      'Integracao futura com perfil comportamental',
    ],
  },
  MAYA_CALENDAR: {
    accent: '#79f0dd',
    accentSoft: 'rgba(31, 112, 98, 0.28)',
    category: 'Ciclos e calendario',
    description: 'Contextualiza fase pessoal, pulsos de energia e direcao de jornada com uma leitura temporal simbolica.',
    name: 'Calendario Maia',
    readiness: 'Em validacao conceitual',
    shortName: 'Preview',
    status: 'coming_soon',
    summaryPoints: [
      'Timeline de ciclos com contexto interpretativo',
      'Conexao com rotina e tomada de decisao',
      'Camada visual pensada para comparativos mensais',
    ],
  },
  BEHAVIOR_PROFILE: {
    accent: '#6f8cff',
    accentSoft: 'rgba(42, 66, 148, 0.32)',
    category: 'Perfil e tomada de decisao',
    description: 'Une tracos observaveis, padroes de resposta e estilo relacional para criar uma leitura operacional.',
    name: 'Perfil Comportamental',
    readiness: 'Beta',
    shortName: 'Beta',
    status: 'preview',
    summaryPoints: [
      'Resumo rapido de padroes de comportamento',
      'Linguagem acessivel para contexto profissional',
      'Preparado para cruzar dados com Jung e numerologia',
    ],
  },
}

export function unwrapApiList<T>(response: ApiListResponse<T> | null | undefined) {
  if (!response) {
    return []
  }

  if (Array.isArray(response)) {
    return response
  }

  return response.data ?? response.items ?? response.results ?? []
}

export function getJungPrePrompt(configs: ModuleConfig[]) {
  const jungConfig = configs.find((config) => config.moduleType === 'JUNG')
  return jungConfig?.prePrompt ?? jungConfig?.systemPrompt ?? DEFAULT_JUNG_PRE_PROMPT
}

function moduleIdFromType(moduleType: ModuleType | null | undefined) {
  const map: Record<ModuleType, string> = {
    JUNG: 'jung',
    NUMEROLOGY: 'numerology',
    MAYA_CALENDAR: 'maya-calendar',
    BEHAVIOR_PROFILE: 'behavior-profile',
  }

  return moduleType ? map[moduleType] : 'jung'
}

function moduleNameFromType(moduleType: ModuleType | null | undefined) {
  return moduleType ? modulePresentation[moduleType].name : 'Jung'
}

function statusFromApi(status: string | null | undefined): SessionStatus {
  if (status === 'completed' || status === 'in_progress' || status === 'needs_review') {
    return status
  }

  if (status === 'COMPLETED') {
    return 'completed'
  }

  if (status === 'NEEDS_REVIEW') {
    return 'needs_review'
  }

  return 'in_progress'
}

function apiRoleToChatRole(role: ApiMessage['role']): ChatMessage['role'] {
  return role === 'USER' ? 'user' : 'assistant'
}

function analysisToSections(analysis: AiAnalysis | null | undefined): ChatSection[] {
  if (!analysis) {
    return []
  }

  return [
    { id: 'central-reading', title: 'Leitura central', body: analysis.centralReading },
    { id: 'pattern', title: 'Padrao percebido', body: analysis.perceivedPattern },
    { id: 'conflict', title: 'Conflito interno', body: analysis.innerConflict },
    { id: 'attention', title: 'Ponto de atencao', body: analysis.attentionPoint },
    { id: 'strength', title: 'Forca disponivel', body: analysis.availableStrength },
    { id: 'question', title: 'Pergunta-chave', body: analysis.keyQuestion },
    { id: 'direction', title: 'Direcao de observacao', body: analysis.nextDirection },
  ].filter((section) => section.body)
}

function analysisToInsights(analysis: AiAnalysis | null | undefined): ChatInsight[] {
  if (!analysis) {
    return []
  }

  const insights: ChatInsight[] = [
    {
      id: 'insight-pattern',
      title: 'Padrao percebido',
      detail: analysis.perceivedPattern,
      signal: 'high',
    },
    {
      id: 'insight-conflict',
      title: 'Conflito interno',
      detail: analysis.innerConflict,
      signal: 'medium',
    },
    {
      id: 'insight-direction',
      title: 'Proxima direcao',
      detail: analysis.nextDirection,
      signal: 'emerging',
    },
  ]

  return insights.filter((insight) => insight.detail)
}

function analysisToTimeline(sessionId: string, analysis: AiAnalysis | null | undefined): SessionTimelineItem[] {
  if (!analysis) {
    return []
  }

  return [
    {
      id: `${sessionId}-central`,
      label: 'Leitura central',
      detail: analysis.centralReading,
    },
    {
      id: `${sessionId}-attention`,
      label: 'Ponto de atencao',
      detail: analysis.attentionPoint,
    },
    {
      id: `${sessionId}-direction`,
      label: 'Direcao sugerida',
      detail: analysis.nextDirection,
    },
  ].filter((item) => item.detail)
}

function metadataString(metadata: Record<string, unknown> | null | undefined, key: string) {
  const value = metadata?.[key]
  return typeof value === 'string' ? value : null
}

export function apiMessageToChatMessage(message: ApiMessage, analysis?: AiAnalysis | null): ChatMessage {
  const isAssistant = message.role === 'ASSISTANT'

  return {
    id: message.id,
    role: apiRoleToChatRole(message.role),
    content: message.content,
    createdAt: message.createdAt,
    mood: isAssistant ? metadataString(message.metadataJson, 'model') ?? 'Analise IA' : undefined,
    sections: isAssistant ? analysisToSections(analysis) : undefined,
  }
}

export function apiSessionToSessionRecord(
  session: ApiSession,
  messages: ApiMessage[] = session.messages ?? [],
  analysis: AiAnalysis | null | undefined = session.analysis,
): SessionRecord {
  const moduleType = session.moduleType ?? 'JUNG'
  const chatMessages = messages.map((message, index) =>
    apiMessageToChatMessage(message, index === messages.length - 1 && message.role === 'ASSISTANT' ? analysis : null),
  )
  const lastUserMessage = [...chatMessages].reverse().find((message) => message.role === 'user')
  const summary = analysis?.summary ?? session.summary ?? 'Sessao em andamento aguardando novas leituras.'

  return {
    id: session.id,
    title: session.title ?? `Sessao ${moduleNameFromType(moduleType)}`,
    moduleId: session.moduleId ?? moduleIdFromType(moduleType),
    moduleName: session.moduleName ?? moduleNameFromType(moduleType),
    status: statusFromApi(session.status),
    createdAt: session.createdAt,
    updatedAt: session.updatedAt,
    summary,
    excerpt: session.excerpt ?? lastUserMessage?.content ?? summary,
    focus: session.focus ?? analysis?.perceivedPattern ?? 'Leitura simbolica',
    tags: session.tags?.length ? session.tags : [moduleNameFromType(moduleType)],
    promptHints: session.promptHints?.length
      ? session.promptHints
      : [
          'O que esta pedindo compreensao agora?',
          'Qual conflito voce sente repetir?',
          'Que parte sua parece mais silenciosa neste momento?',
        ],
    quickInsights: analysisToInsights(analysis),
    messages: chatMessages,
    timeline: analysisToTimeline(session.id, analysis),
  }
}

export function aiResponseToAssistantMessage(response: AiChatResponse) {
  return apiMessageToChatMessage(response.message, response.analysis)
}

export function applyAiResponseToSession(
  currentSession: SessionRecord,
  userMessage: ChatMessage,
  response: AiChatResponse,
): SessionRecord {
  const assistantMessage = aiResponseToAssistantMessage(response)
  const analysis = response.analysis
  const summary = analysis?.summary ?? assistantMessage.content
  const moduleType = (response.message.metadataJson?.moduleType as ModuleType | undefined) ?? 'JUNG'

  return {
    ...currentSession,
    id: response.sessionId,
    title:
      currentSession.id === 'local-jung-session'
        ? `Sessao ${moduleNameFromType(moduleType)}`
        : currentSession.title,
    moduleId: moduleIdFromType(moduleType),
    moduleName: moduleNameFromType(moduleType),
    status: 'in_progress',
    summary,
    excerpt: userMessage.content,
    focus: analysis?.perceivedPattern ?? currentSession.focus,
    tags: [moduleNameFromType(moduleType)],
    quickInsights: analysisToInsights(analysis),
    messages: [...currentSession.messages, assistantMessage],
    timeline: analysisToTimeline(response.sessionId, analysis),
    updatedAt: assistantMessage.createdAt,
  }
}

export function moduleConfigToPlatformModule(config: ModuleConfig): PlatformModule {
  const presentation = modulePresentation[config.moduleType]
  const isActive = config.isActive ?? config.active ?? config.moduleType === 'JUNG'

  return {
    id: moduleIdFromType(config.moduleType),
    name: config.name ?? presentation.name,
    shortName: presentation.shortName,
    description: config.description ?? presentation.description,
    status: isActive ? 'active' : presentation.status,
    category: presentation.category,
    readiness: presentation.readiness,
    accent: presentation.accent,
    accentSoft: presentation.accentSoft,
    route: isActive ? presentation.route : undefined,
    summaryPoints: presentation.summaryPoints,
  }
}

export function buildDashboardOverview(sessions: SessionRecord[], modules: PlatformModule[]): DashboardOverview {
  const activeModules = modules.filter((module) => module.status === 'active').length
  const messagesCount = sessions.reduce((total, session) => total + session.messages.length, 0)
  const inProgressCount = sessions.filter((session) => session.status === 'in_progress').length

  return {
    heroTitle: 'Painel conectado ao backend NestJS',
    heroDescription:
      'A jornada agora usa autenticacao, sessoes e respostas de IA servidas pelo backend, mantendo a experiencia visual do produto.',
    stats: [
      {
        id: 'sessions',
        label: 'Sessoes',
        value: String(sessions.length),
        change: `${inProgressCount} em andamento`,
        description: 'Historico carregado diretamente das rotas protegidas do backend.',
        accent: '#8b7dff',
      },
      {
        id: 'messages',
        label: 'Mensagens',
        value: String(messagesCount),
        change: 'Conversas persistidas',
        description: 'Total conhecido a partir das sessoes e mensagens retornadas pela API.',
        accent: '#53c2ff',
      },
      {
        id: 'modules',
        label: 'Modulos ativos',
        value: String(activeModules),
        change: `${modules.length} configurados`,
        description: 'Catalogo obtido pela rota de configuracao modular.',
        accent: '#79f0dd',
      },
      {
        id: 'auth',
        label: 'Seguranca',
        value: 'JWT',
        change: 'Bearer token',
        description: 'Toda rota protegida usa o token centralizado no client HTTP.',
        accent: '#6f8cff',
      },
    ],
    highlights: [
      {
        id: 'backend',
        title: 'Backend como unica fonte',
        description: 'O front nao chama Gemini e concentra requests na API NestJS.',
        metric: 'API',
      },
      {
        id: 'session-continuity',
        title: 'Continuidade de conversa',
        description: 'O sessionId retornado no primeiro chat passa a ser reutilizado nas mensagens seguintes.',
        metric: 'Sessao',
      },
      {
        id: 'typed-layer',
        title: 'Camada tipada',
        description: 'Requests, responses e erros passam por uma camada unica antes de chegar aos componentes.',
        metric: 'TS',
      },
    ],
    journey: [
      {
        id: 'login',
        title: 'Autenticacao',
        description: 'Login e cadastro guardam accessToken e liberam o painel apenas para usuario autenticado.',
        state: 'completed',
      },
      {
        id: 'chat',
        title: 'Chat via backend',
        description: 'O modulo Jung envia mensagens para /ai/chat e renderiza a analise estruturada retornada.',
        state: 'current',
      },
      {
        id: 'history',
        title: 'Memoria longitudinal',
        description: 'Sessoes, mensagens e analises ja estao isoladas em APIs proprias para evoluir sem refatoracao pesada.',
        state: 'upcoming',
      },
    ],
    recentSessionIds: sessions.slice(0, 3).map((session) => session.id),
  }
}

export function userToSettingsData(user: ApiUser): SettingsData {
  const initials = user.name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join('')

  return {
    profile: {
      name: user.name,
      role: 'Usuario autenticado',
      region: 'Brasil',
      cadence: 'Sob demanda',
      readiness: 'Conta ativa',
      bio: `Sessao conectada ao backend com o email ${user.email}.`,
      avatarInitials: initials || 'NJ',
    },
    privacyNotes: [
      'O front-end envia apenas requests para o backend NestJS.',
      'O token de acesso fica centralizado e e usado como Bearer token nas rotas protegidas.',
      'Chaves de provedores de IA permanecem fora do front-end.',
    ],
    sections: [
      {
        id: 'account',
        title: 'Conta',
        description: 'Dados basicos retornados pela rota protegida /auth/me.',
        items: [
          {
            id: 'email',
            label: 'Email',
            description: 'Identificador principal da sua conta.',
            type: 'select',
            value: user.email,
          },
          {
            id: 'created-at',
            label: 'Criacao da conta',
            description: 'Data registrada pelo backend.',
            type: 'select',
            value: new Date(user.createdAt).toLocaleDateString('pt-BR'),
          },
        ],
      },
      {
        id: 'security',
        title: 'Seguranca',
        description: 'Preferencias operacionais do acesso atual.',
        items: [
          {
            id: 'protected-routes',
            label: 'Rotas protegidas',
            description: 'O painel exige uma sessao autenticada para ser acessado.',
            enabled: true,
            type: 'toggle',
          },
          {
            id: 'gemini-frontend',
            label: 'Gemini no front-end',
            description: 'O front-end nao carrega chave nem chama o provedor diretamente.',
            enabled: false,
            type: 'toggle',
          },
        ],
      },
    ],
  }
}

export function moduleConfigsToPrePromptConfig(configs: ModuleConfig[]): PrePromptConfig {
  const jungConfig = configs.find((config) => config.moduleType === 'JUNG')
  const now = new Date().toISOString()

  return {
    id: jungConfig?.id ?? 'jung-pre-prompt',
    scope: 'Backend NestJS',
    module: 'JUNG',
    objective: 'Orientar uma leitura junguiana cuidadosa, simbolica e util para o usuario final.',
    systemPrompt: jungConfig?.systemPrompt ?? jungConfig?.prePrompt ?? DEFAULT_JUNG_PRE_PROMPT,
    outputContract:
      jungConfig?.outputContract ??
      'Retornar resposta textual e campos estruturados de analise: summary, centralReading, perceivedPattern, innerConflict, attentionPoint, availableStrength, keyQuestion e nextDirection.',
    toneGuidelines: [
      'Usar portugues do Brasil, linguagem clara e cuidadosa.',
      'Evitar determinismo, diagnostico clinico e conclusoes absolutas.',
      'Priorizar simbolismo, tensao psiquica, persona, sombra e continuidade de observacao.',
    ],
    guardrails: [
      'Nao expor chaves ou detalhes internos do provedor de IA.',
      'Nao substituir acompanhamento profissional em temas clinicos sensiveis.',
      'Manter a resposta dentro do contrato estruturado esperado pelo front-end.',
    ],
    variables: [
      {
        id: 'module-type',
        label: 'Modulo',
        token: '{{moduleType}}',
        description: 'Modulo interpretativo enviado ao backend.',
      },
      {
        id: 'session-id',
        label: 'Sessao',
        token: '{{sessionId}}',
        description: 'Identificador reaproveitado para continuar uma conversa.',
      },
    ],
    presets: [
      {
        id: 'jung-default',
        name: 'Jung cuidadoso',
        description: 'Leitura simbolica com foco em sombra, persona, conflito interno e proxima direcao.',
      },
    ],
    versions: [
      {
        id: 'current',
        label: 'Configuracao atual',
        updatedAt: jungConfig?.updatedAt ?? now,
        editor: 'Backend',
        summary: 'Configuracao carregada pela rota /modules-config.',
      },
    ],
  }
}
