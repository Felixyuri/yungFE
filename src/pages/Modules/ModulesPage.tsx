import { Link } from 'react-router-dom'

import { ApiErrorState } from '@/components/shared/ApiErrorState'
import { ModuleCard } from '@/components/shared/ModuleCard'
import { PageSection } from '@/components/shared/PageSection'
import { buttonVariants } from '@/components/ui/button-variants'
import { Panel } from '@/components/ui/Panel'
import { useModuleCatalog } from '@/modules/platform/hooks/useModuleCatalog'
import { cn } from '@/lib/utils'

export function ModulesPage() {
  const { data: modules = [], isError, isLoading, refetch } = useModuleCatalog()

  if (isLoading) {
    return (
      <div className="grid gap-5 xl:grid-cols-4">
        {Array.from({ length: 4 }).map((_, index) => (
          <Panel key={index} className="animate-pulse border-white/8 bg-white/[0.04]" padding="spacious">
            <div className="h-80 rounded-[24px] bg-white/[0.05]" />
          </Panel>
        ))}
      </div>
    )
  }

  if (isError) {
    return <ApiErrorState onRetry={() => void refetch()} />
  }

  return (
    <div className="space-y-8">
      <PageSection
        action={
          <Link className={cn(buttonVariants({ variant: 'primary' }))} to="/chat">
            Entrar no Jung
          </Link>
        }
        description="A experiência já comunica que o produto não é apenas um chat. Cada módulo ocupa uma camada clara dentro da plataforma."
        eyebrow="Arquitetura de expansão"
        title="Ecossistema modular de interpretação pessoal"
      >
        <div className="section-grid">
          <Panel className="border-white/10 bg-[linear-gradient(135deg,rgba(83,194,255,0.16),rgba(139,125,255,0.08),rgba(255,255,255,0.03))]" padding="spacious">
            <div className="space-y-5">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-500">Visão de produto</p>
              <h3 className="font-display text-3xl font-semibold tracking-[-0.05em] text-white">
                Cada novo motor interpretativo entra como módulo, não como remendo.
              </h3>
              <p className="text-[15px] leading-8 text-slate-300">
                O front-end já separa navegação, dados, experiência e domínio. Isso facilita evolução para NestJS, novos
                serviços e futuras versões mobile sem reescrever a base.
              </p>
            </div>
          </Panel>

          <Panel className="border-white/10 bg-white/[0.04]" padding="spacious">
            <div className="space-y-4">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-500">Roadmap narrativo</p>
              <div className="space-y-3">
                <div className="rounded-[22px] border border-white/8 bg-white/[0.04] p-4">
                  <p className="text-sm font-semibold text-white">1. Núcleo Jung</p>
                  <p className="mt-2 text-sm leading-7 text-slate-350">Conversação analítica com histórico e síntese visual.</p>
                </div>
                <div className="rounded-[22px] border border-white/8 bg-white/[0.04] p-4">
                  <p className="text-sm font-semibold text-white">2. Correlação entre módulos</p>
                  <p className="mt-2 text-sm leading-7 text-slate-350">
                    Cruzamento entre leitura psicológica, numerologia e ciclos simbólicos.
                  </p>
                </div>
                <div className="rounded-[22px] border border-white/8 bg-white/[0.04] p-4">
                  <p className="text-sm font-semibold text-white">3. Memória longitudinal</p>
                  <p className="mt-2 text-sm leading-7 text-slate-350">
                    Evolução da pessoa ao longo do tempo com comparativos e recomendações.
                  </p>
                </div>
              </div>
            </div>
          </Panel>
        </div>
      </PageSection>

      <div className="grid gap-5 xl:grid-cols-4">
        {modules.map((module) => (
          <ModuleCard key={module.id} module={module} />
        ))}
      </div>
    </div>
  )
}
