interface PageMeta {
  eyebrow: string
  title: string
  description: string
  badge?: string
}

const pageMetaMap: Array<{
  matches: (pathname: string) => boolean
  meta: PageMeta
}> = [
  {
    matches: (pathname) => pathname === '/',
    meta: {
      eyebrow: 'Panorama',
      title: 'Dashboard',
      description: 'Uma visao executiva da jornada, dos modulos e do estagio atual de leitura pessoal.',
      badge: 'Visao geral',
    },
  },
  {
    matches: (pathname) => pathname.startsWith('/chat'),
    meta: {
      eyebrow: '',
      title: 'Leitura do seu momento',
      description: 'Transforma relato livre em leitura simbolica organizada, elegante e continua.',
      badge: '',
    },
  },
  {
    matches: (pathname) => pathname === '/history',
    meta: {
      eyebrow: 'Memoria de sessao',
      title: 'Historico',
      description: 'Sessoes anteriores com contexto, sintese e abertura para aprofundamento futuro.',
      badge: 'Linha do tempo',
    },
  },
  {
    matches: (pathname) => pathname.startsWith('/history/'),
    meta: {
      eyebrow: 'Leitura detalhada',
      title: 'Detalhe da sessao',
      description: 'Resumo, insights e conversa estruturada para leitura continua do mesmo caso.',
      badge: 'Sessao aberta',
    },
  },
  {
    matches: (pathname) => pathname.startsWith('/modules'),
    meta: {
      eyebrow: 'Plataforma',
      title: 'Modulos',
      description: 'Camadas interpretativas que expandem o produto sem comprometer clareza e coesao visual.',
      badge: 'Roadmap vivo',
    },
  },
  {
    matches: (pathname) => pathname.startsWith('/settings'),
    meta: {
      eyebrow: 'Ambiente',
      title: 'Configuracoes',
      description: 'Preferencias de leitura, idioma, privacidade e preparacao para escala do produto.',
      badge: 'Personalizacao',
    },
  },
  {
    matches: (pathname) => pathname.startsWith('/admin/pre-prompt'),
    meta: {
      eyebrow: 'Admin',
      title: 'Pre-Prompt IA',
      description: 'Modulo administrativo para calibrar o comportamento do motor Jung antes da integracao com backend.',
      badge: 'Prompt Studio',
    },
  },
]

const fallbackMeta: PageMeta = {
  eyebrow: 'Sistema',
  title: 'NovoJung',
  description: 'Plataforma modular de analise pessoal assistida por IA.',
}

export function getPageMeta(pathname: string) {
  return pageMetaMap.find((entry) => entry.matches(pathname))?.meta ?? fallbackMeta
}
