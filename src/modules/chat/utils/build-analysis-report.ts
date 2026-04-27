import type { ChatMessage } from '@/types/chat'
import type { SessionRecord } from '@/types/sessions'

export interface AnalysisReportBlock {
  id: string
  title: string
  body: string
  tone: 'primary' | 'violet' | 'cyan' | 'aqua'
}

export interface AnalysisReportData {
  overview: string
  generatedAt?: string
  sourceThought?: string
  blocks: AnalysisReportBlock[]
}

function normalize(value: string) {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
}

function findLatestByRole(messages: ChatMessage[], role: ChatMessage['role']) {
  return [...messages].reverse().find((message) => message.role === role)
}

function findSectionBody(message: ChatMessage | undefined, candidates: string[]) {
  if (!message?.sections?.length) {
    return null
  }

  const normalizedCandidates = candidates.map(normalize)
  const section = message.sections.find((entry) => {
    const title = normalize(entry.title)
    return normalizedCandidates.some((candidate) => title.includes(candidate))
  })

  return section?.body ?? null
}

export function buildAnalysisReport(session: SessionRecord): AnalysisReportData | null {
  const lastUserMessage = findLatestByRole(session.messages, 'user')
  const lastAssistantMessage = findLatestByRole(session.messages, 'assistant')

  if (!lastAssistantMessage) {
    return null
  }

  const primaryInsight = session.quickInsights[0]?.detail
  const secondaryInsight = session.quickInsights[1]?.detail
  const tertiaryInsight = session.quickInsights[2]?.detail
  const lastTimeline = session.timeline.at(-1)?.detail

  const blocks: AnalysisReportBlock[] = [
    {
      id: 'central-reading',
      title: 'Leitura central',
      body: findSectionBody(lastAssistantMessage, ['leitura central']) ?? session.summary,
      tone: 'primary',
    },
    {
      id: 'pattern',
      title: 'Padrao percebido',
      body:
        findSectionBody(lastAssistantMessage, ['padrao percebido', 'angulo simbolico', 'chave simbolica']) ??
        primaryInsight ??
        session.summary,
      tone: 'violet',
    },
    {
      id: 'conflict',
      title: 'Conflito interno',
      body:
        findSectionBody(lastAssistantMessage, ['conflito interno', 'tensao ativa', 'defesa ativada']) ??
        `A tensao principal desta sessao passa por ${session.focus.toLowerCase()}.`,
      tone: 'cyan',
    },
    {
      id: 'attention',
      title: 'Ponto de atencao',
      body:
        findSectionBody(lastAssistantMessage, ['ponto de atencao', 'protecao', 'custo interno']) ??
        secondaryInsight ??
        'Observe onde o tema comeca a endurecer sua leitura e transforma sensibilidade em defesa automatica.',
      tone: 'aqua',
    },
    {
      id: 'strength',
      title: 'Forca disponivel',
      body:
        findSectionBody(lastAssistantMessage, ['forca disponivel', 'integracao possivel', 'direcao provavel']) ??
        tertiaryInsight ??
        'Ha recurso interno para elaborar esse material com consciencia, sem precisar resolver tudo de forma imediata.',
      tone: 'cyan',
    },
    {
      id: 'question',
      title: 'Pergunta-chave',
      body:
        findSectionBody(lastAssistantMessage, ['pergunta-chave', 'pergunta util', 'pergunta de continuidade']) ??
        session.promptHints[0] ??
        'O que este momento esta pedindo que voce reconheca com mais honestidade?',
      tone: 'violet',
    },
    {
      id: 'direction',
      title: 'Direcao de observacao',
      body:
        findSectionBody(lastAssistantMessage, ['direcao de observacao', 'proximo gesto', 'continuidade']) ??
        lastTimeline ??
        'Observe como esse tema reaparece nos momentos de maior carga emocional e onde ele altera sua forma de responder.',
      tone: 'aqua',
    },
  ]

  return {
    overview: lastAssistantMessage.content,
    generatedAt: lastAssistantMessage.createdAt,
    sourceThought: lastUserMessage?.content ?? session.excerpt,
    blocks,
  }
}
