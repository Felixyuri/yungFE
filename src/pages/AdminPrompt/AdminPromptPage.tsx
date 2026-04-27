import { Bot, History, ShieldCheck, Sparkles, WandSparkles } from 'lucide-react'
import { useState } from 'react'

import { ApiErrorState } from '@/components/shared/ApiErrorState'
import { PageSection } from '@/components/shared/PageSection'
import { Button } from '@/components/ui/Button'
import { Panel } from '@/components/ui/Panel'
import { StatusBadge } from '@/components/ui/StatusBadge'
import { usePrePromptConfig } from '@/modules/admin/hooks/usePrePromptConfig'
import { formatDate, formatTime } from '@/utils/formatters'

export function AdminPromptPage() {
  const { data, isError, isLoading, refetch } = usePrePromptConfig()
  const [systemPrompt, setSystemPrompt] = useState('')
  const [outputContract, setOutputContract] = useState('')
  const [objective, setObjective] = useState('')

  if (isLoading) {
    return (
      <div className="grid gap-5 xl:grid-cols-2">
        {Array.from({ length: 4 }).map((_, index) => (
          <Panel key={index} className="animate-pulse border-white/8 bg-white/[0.04]" padding="spacious">
            <div className="h-64 rounded-[24px] bg-white/[0.05]" />
          </Panel>
        ))}
      </div>
    )
  }

  if (isError) {
    return <ApiErrorState onRetry={() => void refetch()} />
  }

  if (!data) {
    return <ApiErrorState description="A rota /modules-config nao retornou configuracao para o modulo Jung." />
  }

  const resolvedObjective = objective || data.objective
  const resolvedSystemPrompt = systemPrompt || data.systemPrompt
  const resolvedOutputContract = outputContract || data.outputContract

  return (
    <div className="space-y-8">
      <PageSection
        action={<StatusBadge label="Admin mock" tone="active" />}
        description="Modulo administrativo para calibrar o pre-prompt do motor Jung sem mexer no frontend principal."
        eyebrow="Prompt Studio"
        title="Configuracao de pre-prompt"
      >
        <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_360px]">
          <Panel className="border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.06),rgba(255,255,255,0.03))]" padding="spacious">
            <div className="space-y-6">
              <div className="flex flex-wrap items-center gap-3">
                <div className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-slate-300">
                  Escopo {data.scope}
                </div>
                <div className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-slate-300">
                  Modulo {data.module}
                </div>
              </div>

              <div className="space-y-3">
                <label className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Objetivo do motor</label>
                <textarea
                  className="min-h-[96px] w-full rounded-[22px] border border-white/8 bg-night-950/70 px-4 py-4 text-sm leading-7 text-slate-100 outline-none placeholder:text-slate-500"
                  onChange={(event) => setObjective(event.target.value)}
                  placeholder="Defina o objetivo principal do pre-prompt..."
                  value={resolvedObjective}
                />
              </div>

              <div className="space-y-3">
                <label className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">System prompt base</label>
                <textarea
                  className="min-h-[220px] w-full rounded-[22px] border border-white/8 bg-night-950/70 px-4 py-4 text-sm leading-7 text-slate-100 outline-none placeholder:text-slate-500"
                  onChange={(event) => setSystemPrompt(event.target.value)}
                  placeholder="Defina as instrucoes centrais do modelo..."
                  value={resolvedSystemPrompt}
                />
              </div>

              <div className="space-y-3">
                <label className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Contrato de saida</label>
                <textarea
                  className="min-h-[140px] w-full rounded-[22px] border border-white/8 bg-night-950/70 px-4 py-4 text-sm leading-7 text-slate-100 outline-none placeholder:text-slate-500"
                  onChange={(event) => setOutputContract(event.target.value)}
                  placeholder="Defina o formato e as restricoes da resposta..."
                  value={resolvedOutputContract}
                />
              </div>

              <div className="flex flex-wrap gap-3">
                <Button size="lg" variant="primary">Salvar configuracao mock</Button>
                <Button
                  onClick={() => {
                    setObjective(data.objective)
                    setSystemPrompt(data.systemPrompt)
                    setOutputContract(data.outputContract)
                  }}
                  size="lg"
                  type="button"
                  variant="secondary"
                >
                  Restaurar base
                </Button>
              </div>
            </div>
          </Panel>

          <div className="space-y-5">
            <Panel className="border-white/10 bg-white/[0.04]" padding="spacious">
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04]">
                    <WandSparkles className="h-5 w-5 text-signal-aqua" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Preview operacional</p>
                    <h3 className="mt-1 font-display text-2xl font-semibold tracking-[-0.04em] text-white">Como o motor vai se comportar</h3>
                  </div>
                </div>

                <div className="rounded-[22px] border border-white/8 bg-night-950/70 p-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Resumo atual</p>
                  <p className="mt-3 text-sm leading-7 text-slate-200">{resolvedObjective}</p>
                </div>

                <div className="grid gap-3">
                  {data.presets.map((preset) => (
                    <div key={preset.id} className="rounded-[20px] border border-white/8 bg-white/[0.04] p-4">
                      <p className="text-sm font-semibold text-white">{preset.name}</p>
                      <p className="mt-2 text-sm leading-7 text-slate-350">{preset.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            </Panel>

            <Panel className="border-white/10 bg-white/[0.04]" padding="spacious">
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <Bot className="h-5 w-5 text-signal-cyan" />
                  <p className="text-sm font-semibold text-white">Variaveis disponiveis</p>
                </div>
                {data.variables.map((item) => (
                  <div key={item.id} className="rounded-[20px] border border-white/8 bg-white/[0.04] p-4">
                    <div className="flex items-center justify-between gap-3">
                      <p className="text-sm font-semibold text-white">{item.label}</p>
                      <code className="rounded-full border border-white/10 bg-night-950/70 px-3 py-1 text-xs text-signal-aqua">
                        {item.token}
                      </code>
                    </div>
                    <p className="mt-2 text-sm leading-7 text-slate-350">{item.description}</p>
                  </div>
                ))}
              </div>
            </Panel>
          </div>
        </div>
      </PageSection>

      <div className="grid gap-5 xl:grid-cols-3">
        <Panel className="border-white/10 bg-white/[0.04]" padding="spacious">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <Sparkles className="h-5 w-5 text-signal-violet" />
              <p className="text-sm font-semibold text-white">Diretrizes de tom</p>
            </div>
            {data.toneGuidelines.map((item) => (
              <div key={item} className="rounded-[18px] border border-white/8 bg-white/[0.04] p-4 text-sm leading-7 text-slate-350">
                {item}
              </div>
            ))}
          </div>
        </Panel>

        <Panel className="border-white/10 bg-white/[0.04]" padding="spacious">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <ShieldCheck className="h-5 w-5 text-signal-aqua" />
              <p className="text-sm font-semibold text-white">Guardrails</p>
            </div>
            {data.guardrails.map((item) => (
              <div key={item} className="rounded-[18px] border border-white/8 bg-white/[0.04] p-4 text-sm leading-7 text-slate-350">
                {item}
              </div>
            ))}
          </div>
        </Panel>

        <Panel className="border-white/10 bg-white/[0.04]" padding="spacious">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <History className="h-5 w-5 text-signal-cyan" />
              <p className="text-sm font-semibold text-white">Versoes recentes</p>
            </div>
            {data.versions.map((version) => (
              <div key={version.id} className="rounded-[18px] border border-white/8 bg-white/[0.04] p-4">
                <div className="flex items-center justify-between gap-3">
                  <p className="text-sm font-semibold text-white">{version.label}</p>
                  <span className="text-xs uppercase tracking-[0.18em] text-slate-500">
                    {formatDate(version.updatedAt)} {formatTime(version.updatedAt)}
                  </span>
                </div>
                <p className="mt-2 text-sm leading-7 text-slate-350">{version.summary}</p>
                <p className="mt-2 text-xs uppercase tracking-[0.18em] text-slate-500">{version.editor}</p>
              </div>
            ))}
          </div>
        </Panel>
      </div>
    </div>
  )
}
