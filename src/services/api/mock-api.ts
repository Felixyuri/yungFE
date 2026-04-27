import { dashboardOverviewMock } from '@/services/mocks/dashboard'
import { platformModulesMock } from '@/services/mocks/modules'
import { activeChatSessionId, getSessionSnapshot, sessionsMock } from '@/services/mocks/sessions'
import { settingsMock } from '@/services/mocks/settings'
import type { ChatInsight, ChatMessage } from '@/types/chat'
import type { SessionRecord, SessionStatus } from '@/types/sessions'

const runtimeSessions = structuredClone(sessionsMock)

interface ResponseBlueprint {
  test: RegExp
  theme: string
  observation: string
  conflict: string
  attention: string
  strength: string
  question: string
  gesture: string
}

const responseBlueprints: ResponseBlueprint[] = [
  {
    test: /(trabalho|carreira|lideran|empresa|equipe|projeto|negocio)/i,
    theme: 'persona profissional e desejo de autoria',
    observation:
      'o papel que hoje organiza sua presenca externa talvez esteja ficando mais eficiente do que verdadeiro',
    conflict:
      'voce parece dividido entre sustentar uma imagem forte e abrir espaco para uma direcao mais autoral',
    attention:
      'quando a funcao cresce demais, ela pode sequestrar energia que deveria alimentar discernimento e criacao',
    strength:
      'ja existe repertorio, legitimidade e maturidade suficientes para renegociar esse papel sem agir por impulso',
    question:
      'o que, na sua vida profissional, ainda eh compromisso vivo e o que ja virou apenas manutencao de imagem?',
    gesture:
      'mapear onde existe responsabilidade genuina e onde existe apenas manutencao de imagem',
  },
  {
    test: /(relacion|amor|vinculo|afet|rejei|sozinh|intimidade)/i,
    theme: 'aproximacao afetiva e defesa antecipada',
    observation:
      'ha impulso real de vinculo, mas tambem um mecanismo rapido de recuo para preservar autonomia emocional',
    conflict:
      'o desejo de intimidade parece caminhar junto com uma defesa precoce contra dependencia ou rejeicao',
    attention:
      'a distancia pode comecar antes do risco real, apenas para garantir controle sobre a propria exposicao',
    strength:
      'ha consciencia suficiente para perceber o movimento de recuo e interromper esse automatismo com mais presenca',
    question:
      'em que momento a aproximacao deixa de parecer encontro e passa a soar como perigo?',
    gesture:
      'observar se a leitura de ameaca aparece antes do outro realmente se tornar ameacador',
  },
  {
    test: /(criativ|express|arte|escrever|produzir|bloqueio)/i,
    theme: 'expressao espontanea e critica interna',
    observation:
      'a parte criativa parece estar sendo avaliada cedo demais por padroes altos de relevancia e valor',
    conflict:
      'a vontade de expressao ainda entra em choque com uma exigencia intensa de excelencia e justificativa',
    attention:
      'se tudo precisar nascer relevante, a criacao deixa de ser laboratorio e vira teste permanente de identidade',
    strength:
      'voce ja consegue nomear a critica interna, e isso abre espaco para recolocar julgamento no momento certo',
    question:
      'o que voce criaria se nao precisasse provar valor logo na primeira tentativa?',
    gesture:
      'separar fase de criacao de fase de julgamento para devolver fluxo ao processo',
  },
]

function delay<T>(data: T, timeout = 320) {
  return new Promise<T>((resolve) => {
    window.setTimeout(() => resolve(data), timeout)
  })
}

function pickBlueprint(input: string): ResponseBlueprint {
  return (
    responseBlueprints.find((blueprint) => blueprint.test.test(input)) ?? {
      test: /.*/i,
      theme: 'organizacao psiquica e sentido do momento',
      observation:
        'o seu relato sugere material importante tentando ganhar linguagem mais clara e menos fragmentada',
      conflict:
        'ha uma disputa interna entre aliviar a dor rapidamente e realmente compreender o que ela esta tentando dizer',
      attention:
        'quando tudo fica difuso, a tendencia eh buscar alivio imediato sem escutar a estrutura mais profunda do conflito',
      strength:
        'existe materia suficiente para transformar esse desconforto em observacao consciente, e nao apenas em descarga',
      question:
        'qual parte da sua experiencia esta pedindo nome, forma e reconhecimento neste momento?',
      gesture:
        'perceber qual tensao esta pedindo traducao, e nao apenas alivio imediato',
    }
  )
}

function buildAssistantPayload(input: string, session: SessionRecord) {
  const blueprint = pickBlueprint(input)
  const createdAt = new Date().toISOString()
  const excerpt = input.length > 132 ? `${input.slice(0, 132).trim()}...` : input

  const message: ChatMessage = {
    id: `assistant-${crypto.randomUUID()}`,
    role: 'assistant',
    createdAt,
    mood: `Leitura ativa de ${session.title}`,
    content: `Ha um eixo claro entre ${blueprint.theme}. O que voce trouxe indica que ${blueprint.observation}.`,
    sections: [
      {
        id: 'central-reading',
        title: 'Leitura central',
        body: `O trecho "${excerpt}" aponta para uma tensao que nao pede resposta rapida, mas uma reorganizacao mais clara de significado.`,
      },
      {
        id: 'pattern-perceived',
        title: 'Padrao percebido',
        body: `O material sugere que ${blueprint.observation}.`,
      },
      {
        id: 'internal-conflict',
        title: 'Conflito interno',
        body: `No centro da sessao, aparece a tensao de que ${blueprint.conflict}.`,
      },
      {
        id: 'point-of-attention',
        title: 'Ponto de atencao',
        body: blueprint.attention,
      },
      {
        id: 'available-strength',
        title: 'Forca disponivel',
        body: blueprint.strength,
      },
      {
        id: 'key-question',
        title: 'Pergunta-chave',
        body: blueprint.question,
      },
      {
        id: 'observation-direction',
        title: 'Direcao de observacao',
        body: `Vale aprofundar ${blueprint.gesture}, sem transformar isso em ruptura imediata.`,
      },
    ],
  }

  const quickInsights: ChatInsight[] = [
    {
      id: `insight-${crypto.randomUUID()}`,
      title: 'Tema dominante',
      detail: `A conversa orbitou ${blueprint.theme}.`,
      signal: 'high',
    },
    {
      id: `insight-${crypto.randomUUID()}`,
      title: 'Movimento psiquico',
      detail: blueprint.observation,
      signal: 'medium',
    },
    {
      id: `insight-${crypto.randomUUID()}`,
      title: 'Direcao sugerida',
      detail: blueprint.gesture,
      signal: 'emerging',
    },
  ]

  const summary = `${session.title}: a sessao aprofundou ${blueprint.theme}, com foco em ${blueprint.observation}.`

  return {
    message,
    quickInsights,
    summary,
  }
}

function updateRuntimeSession(nextSession: SessionRecord) {
  const index = runtimeSessions.findIndex((entry) => entry.id === nextSession.id)

  if (index >= 0) {
    runtimeSessions[index] = structuredClone(nextSession)
    return
  }

  runtimeSessions.unshift(structuredClone(nextSession))
}

function updateSessionStatus(messagesCount: number): SessionStatus {
  if (messagesCount >= 6) {
    return 'completed'
  }

  return 'in_progress'
}

export const mockApi = {
  async getDashboardOverview() {
    return delay(structuredClone(dashboardOverviewMock))
  },
  async getModules() {
    return delay(structuredClone(platformModulesMock))
  },
  async getSessions() {
    return delay(structuredClone(runtimeSessions))
  },
  async getSessionById(sessionId: string) {
    const session = runtimeSessions.find((entry) => entry.id === sessionId) ?? getSessionSnapshot(sessionId)
    return delay(session ? structuredClone(session) : null)
  },
  async getActiveChatSession() {
    const session = runtimeSessions.find((entry) => entry.id === activeChatSessionId) ?? getSessionSnapshot(activeChatSessionId)
    return delay(session ? structuredClone(session) : null)
  },
  async getSettings() {
    return delay(structuredClone(settingsMock))
  },
  async generateAssistantResponse(input: string, session: SessionRecord) {
    return delay(buildAssistantPayload(input, session), 980)
  },
  async persistSession(session: SessionRecord) {
    const nextSession = {
      ...session,
      updatedAt: new Date().toISOString(),
      status: updateSessionStatus(session.messages.length),
    }

    updateRuntimeSession(nextSession)
    return delay(structuredClone(nextSession), 180)
  },
}
