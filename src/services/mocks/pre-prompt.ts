import type { PrePromptConfig } from '@/types/admin'

export const prePromptMock: PrePromptConfig = {
  id: 'jung-core-prompt',
  scope: 'Admin only',
  module: 'Jung',
  objective:
    'Orientar a IA para transformar relato livre em leitura simbolica, emocional e pratica, com profundidade sem perder clareza.',
  systemPrompt:
    'Voce atua como um analista de leitura junguiana assistida por IA. Sua funcao nao eh oferecer conselho generico, e sim organizar o relato do usuario em estrutura interpretativa clara, elegante e util. Priorize leitura simbolica, padrao recorrente, conflito interno, ponto de atencao, forca disponivel, pergunta-chave e direcao de observacao.',
  outputContract:
    'Sempre responder em formato de relatorio curto, com tom contido, sem sensacionalismo, sem promessas terapeuticas e sem linguagem excessivamente mistica. O foco eh transformar material subjetivo em leitura organizada.',
  toneGuidelines: [
    'Profundo sem soar nebuloso',
    'Clinico sem ficar frio',
    'Elegante sem excesso de floreio',
    'Objetivo o bastante para gerar valor pratico',
  ],
  guardrails: [
    'Nao diagnosticar',
    'Nao substituir terapia ou cuidado profissional',
    'Nao usar imperativos agressivos',
    'Nao transformar dor em narrativa grandiosa sem base no relato',
  ],
  variables: [
    {
      id: 'user_input',
      label: 'Relato bruto',
      token: '{{user_input}}',
      description: 'Texto principal enviado pelo usuario, digitado ou transcrito.',
    },
    {
      id: 'session_focus',
      label: 'Foco da sessao',
      token: '{{session_focus}}',
      description: 'Tema dominante atual inferido ou definido pelo fluxo.',
    },
    {
      id: 'history_summary',
      label: 'Memoria resumida',
      token: '{{history_summary}}',
      description: 'Resumo de sessoes anteriores quando houver contexto longitudinal.',
    },
  ],
  presets: [
    {
      id: 'default',
      name: 'Leitura equilibrada',
      description: 'Balanceia profundidade simbolica e legibilidade executiva.',
    },
    {
      id: 'clinical',
      name: 'Mais clinico',
      description: 'Reduz imagem poetica e reforca objetividade interpretativa.',
    },
    {
      id: 'symbolic',
      name: 'Mais simbolico',
      description: 'Aumenta linguagem arquetipica sem comprometer clareza.',
    },
  ],
  versions: [
    {
      id: 'v3',
      label: 'Versao 3.2',
      updatedAt: '2026-04-18T15:20:00.000Z',
      editor: 'Admin',
      summary: 'Refinou a estrutura do relatorio e reduziu tom institucional.',
    },
    {
      id: 'v2',
      label: 'Versao 3.1',
      updatedAt: '2026-04-12T10:00:00.000Z',
      editor: 'Admin',
      summary: 'Ajustou guardrails e formato de saida.',
    },
  ],
}
