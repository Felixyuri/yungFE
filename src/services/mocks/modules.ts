import type { PlatformModule } from '@/types/modules'

export const platformModulesMock: PlatformModule[] = [
  {
    id: 'jung',
    name: 'Jung',
    shortName: 'Core',
    description:
      'Conversação analítica com leitura simbólica, tensões psíquicas e síntese orientada por arquétipos.',
    status: 'active',
    category: 'Análise profunda',
    readiness: 'Piloto funcional',
    accent: '#8b7dff',
    accentSoft: 'rgba(82, 54, 164, 0.38)',
    route: '/chat',
    summaryPoints: [
      'Mapa entre persona, sombra e tensão atual',
      'Resposta estruturada para leitura confortável',
      'Sessões prontas para histórico e continuidade',
    ],
  },
  {
    id: 'cabalistic-numerology',
    name: 'Numerologia Cabalística',
    shortName: 'Preview',
    description:
      'Leitura de ciclos, assinatura vibracional e padrões recorrentes para complementar a análise narrativa.',
    status: 'preview',
    category: 'Sistema interpretativo',
    readiness: 'Roadmap Q3',
    accent: '#53c2ff',
    accentSoft: 'rgba(27, 94, 132, 0.3)',
    summaryPoints: [
      'Mapeamento de nome, data e frequência pessoal',
      'Camada de leitura comparável entre ciclos',
      'Integração futura com perfil comportamental',
    ],
  },
  {
    id: 'mayan-calendar',
    name: 'Calendário Maia',
    shortName: 'Preview',
    description:
      'Contextualiza fase pessoal, pulsos de energia e direção de jornada com uma leitura temporal simbólica.',
    status: 'coming_soon',
    category: 'Ciclos e calendário',
    readiness: 'Em validação conceitual',
    accent: '#79f0dd',
    accentSoft: 'rgba(31, 112, 98, 0.28)',
    summaryPoints: [
      'Timeline de ciclos com contexto interpretativo',
      'Conexão com rotina e tomada de decisão',
      'Camada visual pensada para comparativos mensais',
    ],
  },
  {
    id: 'behavior-profile',
    name: 'Perfil Comportamental',
    shortName: 'Beta',
    description:
      'Une traços observáveis, padrões de resposta e estilo relacional para criar uma leitura operacional da pessoa.',
    status: 'preview',
    category: 'Perfil e tomada de decisão',
    readiness: 'Design de experiência pronto',
    accent: '#6f8cff',
    accentSoft: 'rgba(42, 66, 148, 0.32)',
    summaryPoints: [
      'Resumo rápido de padrões de comportamento',
      'Linguagem acessível para contexto profissional',
      'Preparado para cruzar dados com Jung e numerologia',
    ],
  },
]
