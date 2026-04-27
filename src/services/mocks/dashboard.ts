import type { DashboardOverview } from '@/types/dashboard'

export const dashboardOverviewMock: DashboardOverview = {
  heroTitle: 'Clareza simbólica com linguagem de produto.',
  heroDescription:
    'NovoJung organiza relatos subjetivos em leituras elegantes, estruturadas e prontas para evoluir em uma plataforma modular de interpretação pessoal.',
  stats: [
    {
      id: 'sessions',
      label: 'Sessões mapeadas',
      value: '18',
      change: '+6 esta semana',
      description: 'Ritmo de uso consistente, com aprofundamento crescente ao longo da jornada.',
      accent: '#8b7dff',
    },
    {
      id: 'modules',
      label: 'Módulos ativos',
      value: '1 / 4',
      change: 'base pronta para expansão',
      description: 'Arquitetura preparada para acoplar novos sistemas interpretativos sem retrabalho visual.',
      accent: '#53c2ff',
    },
    {
      id: 'clarity',
      label: 'Índice de clareza',
      value: '82%',
      change: '+9% no último ciclo',
      description: 'Sinaliza quanto da narrativa pessoal já foi organizado em padrões legíveis.',
      accent: '#79f0dd',
    },
    {
      id: 'profile',
      label: 'Perfil em consolidação',
      value: '3 camadas',
      change: 'Persona, tensão e direção',
      description: 'A base de leitura atual já sustenta continuidade, histórico e recomendações futuras.',
      accent: '#6f8cff',
    },
  ],
  highlights: [
    {
      id: 'motif',
      title: 'Motivo dominante',
      description: 'Conflito entre imagem funcional e impulso de autenticidade aparece como fio recorrente.',
      metric: 'Persona x vocação',
    },
    {
      id: 'energy',
      title: 'Energia psíquica',
      description: 'Existe muita carga concentrada em decisões profissionais e pouca descarga simbólica.',
      metric: 'Alta tensão',
    },
    {
      id: 'movement',
      title: 'Movimento atual',
      description: 'A jornada deixou de ser apenas desabafo e passou a formar linguagem de autopercepção.',
      metric: 'Organização crescente',
    },
  ],
  journey: [
    {
      id: 'capture',
      title: 'Coleta narrativa',
      description: 'Sessões registram conflitos, impulsos e padrões emocionais em linguagem livre.',
      state: 'completed',
    },
    {
      id: 'analysis',
      title: 'Leitura simbólica',
      description: 'O módulo Jung transforma relato em estrutura analítica com camadas de interpretação.',
      state: 'current',
    },
    {
      id: 'cross-module',
      title: 'Correlação modular',
      description: 'A próxima fase cruza leitura junguiana com numerologia, calendário e perfil.',
      state: 'upcoming',
    },
    {
      id: 'continuity',
      title: 'Memória longitudinal',
      description: 'Sessões passam a gerar linha do tempo, comparativos e visão de evolução pessoal.',
      state: 'upcoming',
    },
  ],
  recentSessionIds: ['jung-career-threshold', 'jung-relational-tension', 'jung-creative-cycle'],
}
