import type { SessionRecord } from '@/types/sessions'

export const activeChatSessionId = 'jung-career-threshold'

export const sessionsMock: SessionRecord[] = [
  {
    id: 'jung-shadow-map',
    title: 'A sombra por trás da necessidade de controle',
    moduleId: 'jung',
    moduleName: 'Jung',
    status: 'completed',
    createdAt: '2026-04-03T20:10:00.000Z',
    updatedAt: '2026-04-03T20:42:00.000Z',
    summary:
      'Sessão consolidou um padrão de rigidez funcional usado como defesa contra medo de exposição emocional.',
    excerpt:
      'Relato sobre esforço constante para manter tudo previsível, acompanhado de irritação quando algo escapa do plano.',
    focus: 'Controle, vulnerabilidade e persona de eficiência.',
    tags: ['Sombra', 'Controle', 'Autoproteção'],
    promptHints: [
      'Quando a necessidade de controle cresce mais rápido?',
      'O que você teme que apareça se relaxar o papel de eficiência?',
      'Qual parte sua está tentando evitar constrangimento?',
    ],
    quickInsights: [
      {
        id: 'shadow-pressure',
        title: 'Pressão da sombra',
        detail: 'O excesso de controle parece esconder receio de julgamento e perda de valor.',
        signal: 'high',
      },
      {
        id: 'persona-demand',
        title: 'Persona funcional',
        detail: 'A imagem de competência continua sendo usada como escudo relacional.',
        signal: 'medium',
      },
      {
        id: 'release-path',
        title: 'Ponto de liberação',
        detail: 'Há espaço para praticar vulnerabilidade sem abrir mão de estrutura.',
        signal: 'emerging',
      },
    ],
    messages: [
      {
        id: 'msg-shadow-1',
        role: 'user',
        content:
          'Sinto que preciso controlar cada etapa do meu dia. Quando algo foge do roteiro, fico tenso e irritado.',
        createdAt: '2026-04-03T20:10:00.000Z',
      },
      {
        id: 'msg-shadow-2',
        role: 'assistant',
        content:
          'Existe um padrão de rigidez que parece menos sobre organização e mais sobre manter sua imagem interna protegida.',
        createdAt: '2026-04-03T20:12:00.000Z',
        sections: [
          {
            id: 'central-reading',
            title: 'Leitura central',
            body: 'O controle aparece como defesa contra a possibilidade de falhar diante de si mesmo e dos outros.',
          },
          {
            id: 'shadow',
            title: 'Sombra sugerida',
            body: 'Há uma parte mais espontânea e vulnerável sendo reprimida porque ela ameaça a narrativa de eficiência.',
          },
          {
            id: 'integration',
            title: 'Integração possível',
            body: 'A tarefa não é abandonar estrutura, e sim reduzir o uso dela como armadura emocional.',
          },
        ],
      },
      {
        id: 'msg-shadow-3',
        role: 'user',
        content:
          'Faz sentido. Quando penso em afrouxar, sinto medo de parecer desleixado ou incapaz.',
        createdAt: '2026-04-03T20:20:00.000Z',
      },
      {
        id: 'msg-shadow-4',
        role: 'assistant',
        content:
          'O medo não é apenas operacional. Ele toca valor pessoal, reputação e a ideia de ser respeitado.',
        createdAt: '2026-04-03T20:23:00.000Z',
        sections: [
          {
            id: 'value',
            title: 'Valor pessoal',
            body: 'A sua psique parece associar organização extrema a merecimento e segurança relacional.',
          },
          {
            id: 'tension',
            title: 'Tensão ativa',
            body: 'Quanto mais você tenta garantir perfeição, menos espaço resta para descanso psíquico.',
          },
          {
            id: 'question',
            title: 'Pergunta de continuidade',
            body: 'Onde você pode experimentar flexibilidade sem interpretar isso como queda de valor?',
          },
        ],
      },
    ],
    timeline: [
      {
        id: 'timeline-shadow-1',
        label: 'Gatilho percebido',
        detail: 'Falta de previsibilidade gerou tensão imediata.',
      },
      {
        id: 'timeline-shadow-2',
        label: 'Estrutura simbólica',
        detail: 'Controle foi lido como compensação para medo de exposição.',
      },
      {
        id: 'timeline-shadow-3',
        label: 'Próxima exploração',
        detail: 'Testar pequenas flexibilizações sem colapso da autoimagem.',
      },
    ],
  },
  {
    id: 'jung-relational-tension',
    title: 'Ambivalência afetiva e necessidade de reconhecimento',
    moduleId: 'jung',
    moduleName: 'Jung',
    status: 'needs_review',
    createdAt: '2026-04-10T18:05:00.000Z',
    updatedAt: '2026-04-10T18:41:00.000Z',
    summary:
      'A sessão mostrou desejo de proximidade convivendo com defesa antecipada contra rejeição.',
    excerpt:
      'Relato sobre se afastar justamente quando surge a chance de conexão mais real, como se o vínculo ameaçasse a autonomia.',
    focus: 'Desejo de vínculo, medo de rejeição e proteção da autonomia.',
    tags: ['Relacionamentos', 'Reconhecimento', 'Defesa'],
    promptHints: [
      'Em que momento a aproximação começa a parecer ameaça?',
      'Você busca ser visto ou busca não ser ferido?',
      'Que imagem de si tenta proteger no vínculo?',
    ],
    quickInsights: [
      {
        id: 'proximity',
        title: 'Aproximação ambivalente',
        detail: 'O desejo de intimidade cresce junto com um reflexo de retração.',
        signal: 'high',
      },
      {
        id: 'recognition',
        title: 'Necessidade de reconhecimento',
        detail: 'Existe busca por validação afetiva, mas com receio de depender dela.',
        signal: 'medium',
      },
      {
        id: 'autonomy',
        title: 'Autonomia como defesa',
        detail: 'Independência pode estar sendo usada para prevenir vulnerabilidade relacional.',
        signal: 'emerging',
      },
    ],
    messages: [
      {
        id: 'msg-relation-1',
        role: 'user',
        content:
          'Quando começo a me conectar de verdade com alguém, sinto vontade de me afastar e ficar frio.',
        createdAt: '2026-04-10T18:05:00.000Z',
      },
      {
        id: 'msg-relation-2',
        role: 'assistant',
        content:
          'Seu relato sugere uma ambivalência clássica: desejo de vínculo e medo de ser absorvido ou ferido pela proximidade.',
        createdAt: '2026-04-10T18:09:00.000Z',
        sections: [
          {
            id: 'bond',
            title: 'Leitura do vínculo',
            body: 'A aproximação desperta desejo real, mas também ativa um sistema interno de contenção.',
          },
          {
            id: 'defense',
            title: 'Defesa ativada',
            body: 'O distanciamento aparece como forma de manter dignidade e autonomia diante do risco afetivo.',
          },
          {
            id: 'next',
            title: 'Continuidade',
            body: 'Vale observar se o frio emocional surge antes mesmo de existir ameaça concreta.',
          },
        ],
      },
      {
        id: 'msg-relation-3',
        role: 'user',
        content:
          'Parece isso. É como se eu antecipasse a rejeição e preferisse recuar primeiro.',
        createdAt: '2026-04-10T18:18:00.000Z',
      },
      {
        id: 'msg-relation-4',
        role: 'assistant',
        content:
          'Antecipar a rejeição preserva controle, mas cobra o preço de impedir a experiência real da relação.',
        createdAt: '2026-04-10T18:22:00.000Z',
        sections: [
          {
            id: 'protection',
            title: 'Proteção',
            body: 'O recuo evita dor imediata, mas também congela a possibilidade de reciprocidade autêntica.',
          },
          {
            id: 'pattern',
            title: 'Padrão central',
            body: 'A ferida não está apenas na rejeição futura; está na expectativa já instalada dentro de você.',
          },
          {
            id: 'gesture',
            title: 'Pequeno gesto',
            body: 'Experimente sustentar proximidade por mais tempo antes de interpretar o risco como fato.',
          },
        ],
      },
    ],
    timeline: [
      {
        id: 'timeline-relation-1',
        label: 'Tema emergente',
        detail: 'A intimidade ativou retração e controle emocional.',
      },
      {
        id: 'timeline-relation-2',
        label: 'Formulação',
        detail: 'A defesa foi compreendida como antecipação de rejeição.',
      },
      {
        id: 'timeline-relation-3',
        label: 'Ponto de atenção',
        detail: 'Observar se a distância acontece antes da ameaça ser real.',
      },
    ],
  },
  {
    id: 'jung-career-threshold',
    title: 'Entre liderança externa e vontade interna',
    moduleId: 'jung',
    moduleName: 'Jung',
    status: 'in_progress',
    createdAt: '2026-04-17T19:15:00.000Z',
    updatedAt: '2026-04-18T00:12:00.000Z',
    summary:
      'A sessão atual explora a tensão entre performance de liderança, desejo de autonomia e sinal de esgotamento simbólico.',
    excerpt:
      'Narrativa sobre sentir reconhecimento externo crescente, mas pouca identificação com o papel assumido.',
    focus: 'Persona profissional, autenticidade e transição de ciclo.',
    tags: ['Carreira', 'Persona', 'Vocação'],
    promptHints: [
      'Onde você está sendo mais competente do que verdadeiro?',
      'Qual papel profissional já não sustenta sua energia?',
      'Se você não precisasse provar nada, o que faria diferente?',
    ],
    quickInsights: [
      {
        id: 'persona',
        title: 'Persona profissional',
        detail: 'Você consegue liderar, mas o papel começa a soar mais performático do que orgânico.',
        signal: 'high',
      },
      {
        id: 'exhaustion',
        title: 'Sinal de esgotamento',
        detail: 'Existe fadiga subjetiva quando a imagem externa exige presença constante.',
        signal: 'medium',
      },
      {
        id: 'calling',
        title: 'Chamado emergente',
        detail: 'A vontade interna aponta menos para ruptura e mais para realinhamento.',
        signal: 'emerging',
      },
    ],
    messages: [
      {
        id: 'msg-career-1',
        role: 'user',
        content:
          'Tenho assumido um papel de liderança mais forte, mas sinto que estou ficando longe do que realmente quero construir.',
        createdAt: '2026-04-17T19:15:00.000Z',
      },
      {
        id: 'msg-career-2',
        role: 'assistant',
        content:
          'O seu relato mostra um descompasso entre reconhecimento externo e identificação interna com o papel que hoje precisa sustentar.',
        createdAt: '2026-04-17T19:19:00.000Z',
        sections: [
          {
            id: 'core',
            title: 'Leitura central',
            body: 'Há competência real no personagem de liderança, mas ele começa a consumir energia psíquica demais.',
          },
          {
            id: 'archetype',
            title: 'Chave simbólica',
            body: 'Parece existir um conflito entre a persona do estrategista e uma vocação mais autoral e contemplativa.',
          },
          {
            id: 'question',
            title: 'Pergunta útil',
            body: 'Qual parte de você se sente admirada nesse papel, e qual parte se sente afastada?',
          },
        ],
      },
      {
        id: 'msg-career-3',
        role: 'user',
        content:
          'É exatamente isso. Sou visto como referência, mas por dentro sinto vontade de desenhar algo mais meu e menos institucional.',
        createdAt: '2026-04-17T19:26:00.000Z',
      },
      {
        id: 'msg-career-4',
        role: 'assistant',
        content:
          'O desejo não parece ser abandonar estrutura, e sim recuperar autoria sem perder a potência que você já construiu.',
        createdAt: '2026-04-17T19:31:00.000Z',
        sections: [
          {
            id: 'tension',
            title: 'Tensão ativa',
            body: 'A persona de liderança trouxe status e utilidade, mas agora pede renegociação de forma e sentido.',
          },
          {
            id: 'direction',
            title: 'Direção provável',
            body: 'O próximo passo pode ser curar a distância entre reputação e expressão genuína.',
          },
          {
            id: 'continuity',
            title: 'Continuidade',
            body: 'Mapear onde existe obrigação performática e onde existe criação viva pode clarificar a transição.',
          },
        ],
      },
    ],
    timeline: [
      {
        id: 'timeline-career-1',
        label: 'Ponto de partida',
        detail: 'Reconhecimento externo alto com queda de identificação interna.',
      },
      {
        id: 'timeline-career-2',
        label: 'Leitura simbólica',
        detail: 'A persona de liderança se fortaleceu além da vocação autoral.',
      },
      {
        id: 'timeline-career-3',
        label: 'Próxima abertura',
        detail: 'Explorar transição de papel sem romper com capital já acumulado.',
      },
    ],
  },
  {
    id: 'jung-creative-cycle',
    title: 'Criatividade bloqueada sob excesso de racionalização',
    moduleId: 'jung',
    moduleName: 'Jung',
    status: 'completed',
    createdAt: '2026-04-14T21:30:00.000Z',
    updatedAt: '2026-04-14T22:06:00.000Z',
    summary:
      'A análise apontou que a criatividade está menos ausente do que excessivamente monitorada por critérios de validação.',
    excerpt:
      'Queixa de falta de fluxo criativo, acompanhada de revisão constante e medo de produzir algo sem densidade.',
    focus: 'Criatividade, crítica interna e risco de exposição.',
    tags: ['Criatividade', 'Crítica interna', 'Expressão'],
    promptHints: [
      'O que sua crítica interna exige antes de permitir criação?',
      'Quando a criatividade se transforma em prova de valor?',
      'Qual produção você faria se não precisasse impressionar ninguém?',
    ],
    quickInsights: [
      {
        id: 'critic',
        title: 'Crítico interno dominante',
        detail: 'A régua de excelência está entrando cedo demais no processo criativo.',
        signal: 'high',
      },
      {
        id: 'flow',
        title: 'Fluxo interrompido',
        detail: 'A criação está sendo avaliada antes mesmo de ganhar forma suficiente.',
        signal: 'medium',
      },
      {
        id: 'permission',
        title: 'Permissão criativa',
        detail: 'Existe produção possível quando o julgamento é deslocado para depois.',
        signal: 'emerging',
      },
    ],
    messages: [
      {
        id: 'msg-creative-1',
        role: 'user',
        content:
          'Sinto que minha criatividade sumiu, mas ao mesmo tempo tudo que começo parece insuficiente.',
        createdAt: '2026-04-14T21:30:00.000Z',
      },
      {
        id: 'msg-creative-2',
        role: 'assistant',
        content:
          'Talvez a criatividade não tenha sumido. Ela pode estar sendo vigiada cedo demais por uma instância crítica muito rígida.',
        createdAt: '2026-04-14T21:33:00.000Z',
        sections: [
          {
            id: 'read',
            title: 'Leitura central',
            body: 'O bloqueio parece surgir quando a criação precisa nascer já validada, madura e defensável.',
          },
          {
            id: 'dynamic',
            title: 'Dinâmica psíquica',
            body: 'A espontaneidade é interrompida por uma exigência de impacto e consistência imediata.',
          },
          {
            id: 'practice',
            title: 'Prática sugerida',
            body: 'Separar fase de gerar da fase de avaliar pode restaurar movimento criativo.',
          },
        ],
      },
      {
        id: 'msg-creative-3',
        role: 'user',
        content:
          'Sim. Parece que tudo precisa nascer relevante. Se não for muito bom, eu nem continuo.',
        createdAt: '2026-04-14T21:43:00.000Z',
      },
      {
        id: 'msg-creative-4',
        role: 'assistant',
        content:
          'A exigência de relevância total transforma criação em teste de identidade, e não em laboratório simbólico.',
        createdAt: '2026-04-14T21:47:00.000Z',
        sections: [
          {
            id: 'identity',
            title: 'Identidade em jogo',
            body: 'O material criativo está sendo confundido com prova de valor pessoal.',
          },
          {
            id: 'cost',
            title: 'Custo interno',
            body: 'Quanto maior a vigilância, menor a chance de aparecer algo vivo e surpreendente.',
          },
          {
            id: 'next-step',
            title: 'Continuidade',
            body: 'Produzir rascunhos deliberadamente imperfeitos pode enfraquecer a tirania da crítica inicial.',
          },
        ],
      },
    ],
    timeline: [
      {
        id: 'timeline-creative-1',
        label: 'Queixa inicial',
        detail: 'Sensação de ausência criativa acompanhada de exigência excessiva.',
      },
      {
        id: 'timeline-creative-2',
        label: 'Hipótese analítica',
        detail: 'A crítica interna foi identificada como bloqueio principal.',
      },
      {
        id: 'timeline-creative-3',
        label: 'Abertura prática',
        detail: 'Separar geração de avaliação como treino de reabilitação criativa.',
      },
    ],
  },
]

export function getSessionSnapshot(sessionId: string) {
  const session = sessionsMock.find((entry) => entry.id === sessionId)

  if (!session) {
    return null
  }

  return structuredClone(session)
}
