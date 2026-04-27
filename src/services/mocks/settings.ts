import type { SettingsData } from '@/types/settings'

export const settingsMock: SettingsData = {
  profile: {
    name: 'Yuri Santos',
    role: 'Founder Preview',
    region: 'Brasil',
    cadence: '2 sessões por semana',
    readiness: 'Perfil em expansão',
    bio: 'Perfil orientado a autoconhecimento estratégico, com ênfase em leitura profunda, clareza narrativa e visão modular.',
    avatarInitials: 'YS',
  },
  sections: [
    {
      id: 'visual',
      title: 'Experiência visual',
      description: 'Preferências de leitura para manter foco, ritmo e conforto cognitivo.',
      items: [
        {
          id: 'deep-mode',
          label: 'Contraste profundo',
          description: 'Mantém a interface escura com realce sutil em pontos de leitura.',
          type: 'toggle',
          enabled: true,
        },
        {
          id: 'density',
          label: 'Densidade do layout',
          description: 'Define quanto conteúdo aparece em cada bloco da experiência.',
          type: 'select',
          value: 'Confortável',
          options: ['Compacta', 'Confortável', 'Editorial'],
        },
      ],
    },
    {
      id: 'language',
      title: 'Idioma e voz',
      description: 'Ajustes para o tom das leituras e do conteúdo apresentado.',
      items: [
        {
          id: 'language',
          label: 'Idioma principal',
          description: 'Idioma padrão das respostas do sistema.',
          type: 'select',
          value: 'Português (BR)',
          options: ['Português (BR)', 'English'],
        },
        {
          id: 'tone',
          label: 'Tom analítico',
          description: 'Equilibra profundidade psicológica e clareza estratégica.',
          type: 'select',
          value: 'Clínico e elegante',
          options: ['Clínico e elegante', 'Mais simbólico', 'Mais objetivo'],
        },
      ],
    },
    {
      id: 'notifications',
      title: 'Notificações',
      description: 'Lembretes e sinais de continuidade da jornada.',
      items: [
        {
          id: 'session-reminder',
          label: 'Lembrete de reflexão',
          description: 'Sugere retorno quando um tema importante fica aberto.',
          type: 'toggle',
          enabled: true,
        },
        {
          id: 'module-updates',
          label: 'Avisos de novos módulos',
          description: 'Informa quando camadas como numerologia e calendário entram em preview.',
          type: 'toggle',
          enabled: true,
        },
      ],
    },
    {
      id: 'privacy',
      title: 'Privacidade',
      description: 'Parâmetros de segurança e retenção pensados para relatos sensíveis.',
      items: [
        {
          id: 'history-retention',
          label: 'Retenção de sessões',
          description: 'Tempo de permanência do histórico completo no ambiente.',
          type: 'select',
          value: '180 dias',
          options: ['90 dias', '180 dias', '365 dias'],
        },
        {
          id: 'sensitive-tagging',
          label: 'Marcação automática de sensibilidade',
          description: 'Sinaliza sessões com conteúdo emocionalmente delicado.',
          type: 'toggle',
          enabled: true,
        },
      ],
    },
  ],
  privacyNotes: [
    'Sessões podem ser segmentadas por módulo sem misturar contexto bruto.',
    'A arquitetura já separa camada visual, dados mockados e integração futura com API.',
    'O histórico pode evoluir para criptografia por sessão sem quebrar a experiência.',
  ],
}
