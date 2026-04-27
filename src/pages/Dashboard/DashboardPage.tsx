import { ArrowRight, BrainCircuit, Layers3, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'

import { ApiErrorState } from '@/components/shared/ApiErrorState'
import { AnalysisHighlights } from '@/modules/analysis/components/AnalysisHighlights'
import { useDashboardOverview } from '@/modules/dashboard/hooks/useDashboardOverview'
import { useSessionHistory } from '@/modules/history/hooks/useSessionHistory'
import { useModuleCatalog } from '@/modules/platform/hooks/useModuleCatalog'
import { DashboardStatCard } from '@/components/shared/DashboardStatCard'
import { ModuleCard } from '@/components/shared/ModuleCard'
import { PageSection } from '@/components/shared/PageSection'
import { SessionCard } from '@/components/shared/SessionCard'
import { buttonVariants } from '@/components/ui/button-variants'
import { Panel } from '@/components/ui/Panel'
import { cn } from '@/lib/utils'

export function DashboardPage() {
  const {
    data: overview,
    isError: isOverviewError,
    isLoading: isOverviewLoading,
    refetch: refetchOverview,
  } = useDashboardOverview()
  const {
    data: sessions = [],
    isError: isSessionsError,
    isLoading: isSessionsLoading,
    refetch: refetchSessions,
  } = useSessionHistory()
  const {
    data: modules = [],
    isError: isModulesError,
    isLoading: isModulesLoading,
    refetch: refetchModules,
  } = useModuleCatalog()

  if (isOverviewError || isSessionsError || isModulesError) {
    return (
      <ApiErrorState
        onRetry={() => {
          void refetchOverview()
          void refetchSessions()
          void refetchModules()
        }}
      />
    )
  }

  if (isOverviewLoading || isSessionsLoading || isModulesLoading || !overview) {
    return (
      <div className="grid gap-6 lg:grid-cols-2">
        {Array.from({ length: 4 }).map((_, index) => (
          <Panel key={index} className="animate-pulse border-white/8 bg-white/[0.04]" padding="spacious">
            <div className="h-56 rounded-[24px] bg-white/[0.05]" />
          </Panel>
        ))}
      </div>
    )
  }

  const recentSessions = overview.recentSessionIds
    .map((sessionId) => sessions.find((session) => session.id === sessionId))
    .filter(Boolean)

  return (
    <div className="space-y-8">
      <PageSection
        action={
          <Link className={cn(buttonVariants({ variant: 'primary', size: 'lg' }))} to="/chat">
            Abrir núcleo Jung
            <ArrowRight className="h-4 w-4" />
          </Link>
        }
        description={overview.heroDescription}
        eyebrow="Investor-ready experience"
        title="Uma plataforma de leitura pessoal que parece produto real desde o primeiro clique."
      >
        <div className="section-grid">
          <Panel
            className="relative overflow-hidden border-white/10 bg-[linear-gradient(135deg,rgba(139,125,255,0.18),rgba(83,194,255,0.08),rgba(255,255,255,0.03))]"
            padding="spacious"
          >
            <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,transparent,rgba(121,240,221,0.8),transparent)]" />
            <div className="space-y-8">
              <div className="max-w-2xl space-y-4">
                <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.05] px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-slate-300">
                  <Sparkles className="h-3.5 w-3.5 text-signal-aqua" />
                  Plataforma modular assistida por IA
                </div>
                <div className="space-y-3">
                  <h3 className="font-display text-4xl font-semibold tracking-[-0.05em] text-white">
                    {overview.heroTitle}
                  </h3>
                  <p className="text-[15px] leading-8 text-slate-300">
                    O módulo Jung já funciona como núcleo inicial, enquanto a estrutura visual e de dados já antecipa novos
                    motores interpretativos sem quebrar o produto.
                  </p>
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-3">
                <div className="rounded-[24px] border border-white/8 bg-night-900/60 p-5">
                  <BrainCircuit className="h-5 w-5 text-signal-cyan" />
                  <p className="mt-4 text-sm font-semibold text-white">Leitura profunda</p>
                  <p className="mt-2 text-sm leading-7 text-slate-350">
                    A conversa é tratada como material analítico, não como chat genérico.
                  </p>
                </div>
                <div className="rounded-[24px] border border-white/8 bg-night-900/60 p-5">
                  <Layers3 className="h-5 w-5 text-signal-violet" />
                  <p className="mt-4 text-sm font-semibold text-white">Arquitetura escalável</p>
                  <p className="mt-2 text-sm leading-7 text-slate-350">
                    Camadas de módulos, mocks, serviços e estado já separadas para backend futuro.
                  </p>
                </div>
                <div className="rounded-[24px] border border-white/8 bg-night-900/60 p-5">
                  <Sparkles className="h-5 w-5 text-signal-aqua" />
                  <p className="mt-4 text-sm font-semibold text-white">Visual de alto valor</p>
                  <p className="mt-2 text-sm leading-7 text-slate-350">
                    Interface desenhada para transmitir clareza, profundidade e visão premium.
                  </p>
                </div>
              </div>
            </div>
          </Panel>

          <AnalysisHighlights highlights={overview.highlights} />
        </div>
      </PageSection>

      <div className="grid gap-5 xl:grid-cols-4">
        {overview.stats.map((stat) => (
          <DashboardStatCard key={stat.id} stat={stat} />
        ))}
      </div>

      <div className="section-grid">
        <PageSection
          className="h-full"
          description="Sessões recentes evidenciam continuidade narrativa e organização crescente do histórico."
          eyebrow="Continuidade"
          title="Análises recentes"
        >
          <div className="grid gap-5 lg:grid-cols-3">
            {recentSessions.map((session) =>
              session ? <SessionCard key={session.id} compact session={session} /> : null,
            )}
          </div>
        </PageSection>

        <Panel className="h-fit border-white/10 bg-white/[0.04]" padding="spacious">
          <div className="space-y-5">
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-500">Jornada do produto</p>
              <h3 className="font-display text-2xl font-semibold tracking-[-0.04em] text-white">
                Do relato subjetivo à memória longitudinal
              </h3>
            </div>
            <div className="space-y-3">
              {overview.journey.map((stage) => (
                <div key={stage.id} className="rounded-[22px] border border-white/8 bg-white/[0.04] p-4">
                  <div className="flex items-center justify-between gap-3">
                    <p className="text-sm font-semibold text-white">{stage.title}</p>
                    <span
                      className={cn(
                        'rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em]',
                        stage.state === 'completed' && 'bg-signal-aqua/12 text-signal-aqua',
                        stage.state === 'current' && 'bg-signal-violet/12 text-signal-violet',
                        stage.state === 'upcoming' && 'bg-white/[0.06] text-slate-300',
                      )}
                    >
                      {stage.state === 'completed'
                        ? 'Concluído'
                        : stage.state === 'current'
                          ? 'Atual'
                          : 'Próximo'}
                    </span>
                  </div>
                  <p className="mt-3 text-sm leading-7 text-slate-350">{stage.description}</p>
                </div>
              ))}
            </div>
          </div>
        </Panel>
      </div>

      <PageSection
        action={
          <Link className={cn(buttonVariants({ variant: 'secondary' }))} to="/modules">
            Ver todos os módulos
          </Link>
        }
        description="A plataforma já mostra claramente que o módulo Jung é o núcleo inicial, enquanto novas camadas aguardam ativação."
        eyebrow="Plataforma modular"
        title="Módulos desenhados para expansão"
      >
        <div className="grid gap-5 xl:grid-cols-4">
          {modules.map((module) => (
            <ModuleCard key={module.id} module={module} />
          ))}
        </div>
      </PageSection>
    </div>
  )
}
