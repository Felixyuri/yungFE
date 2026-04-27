import { ShieldCheck } from 'lucide-react'

import { ApiErrorState } from '@/components/shared/ApiErrorState'
import { PageSection } from '@/components/shared/PageSection'
import { Panel } from '@/components/ui/Panel'
import { StatusBadge } from '@/components/ui/StatusBadge'
import { useSettingsData } from '@/modules/settings/hooks/useSettingsData'

export function SettingsPage() {
  const { data, isError, isLoading, refetch } = useSettingsData()

  if (isLoading) {
    return (
      <div className="grid gap-5 lg:grid-cols-2">
        {Array.from({ length: 4 }).map((_, index) => (
          <Panel key={index} className="animate-pulse border-white/8 bg-white/[0.04]" padding="spacious">
            <div className="h-56 rounded-[24px] bg-white/[0.05]" />
          </Panel>
        ))}
      </div>
    )
  }

  if (isError) {
    return <ApiErrorState onRetry={() => void refetch()} />
  }

  if (!data) {
    return <ApiErrorState description="A rota /auth/me nao retornou dados para montar as configuracoes." />
  }

  return (
    <div className="space-y-8">
      <PageSection
        action={<StatusBadge label="Pronto para escalar" tone="active" />}
        description="Configurações simples, limpas e já preparadas para virar tela real de produto quando o backend entrar."
        eyebrow="Ambiente pessoal"
        title="Preferências e privacidade"
      >
        <div className="section-grid">
          <Panel className="border-white/10 bg-[linear-gradient(135deg,rgba(139,125,255,0.14),rgba(255,255,255,0.03))]" padding="spacious">
            <div className="flex items-start gap-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-[22px] border border-white/10 bg-white/[0.05] font-display text-2xl text-white">
                {data.profile.avatarInitials}
              </div>
              <div className="space-y-2">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-500">{data.profile.role}</p>
                <h3 className="font-display text-3xl font-semibold tracking-[-0.05em] text-white">{data.profile.name}</h3>
                <p className="text-sm leading-7 text-slate-350">{data.profile.bio}</p>
              </div>
            </div>

            <div className="mt-6 grid gap-4 md:grid-cols-3">
              <div className="rounded-[22px] border border-white/8 bg-white/[0.04] p-4">
                <p className="text-xs uppercase tracking-[0.18em] text-slate-500">Região</p>
                <p className="mt-3 text-sm font-semibold text-white">{data.profile.region}</p>
              </div>
              <div className="rounded-[22px] border border-white/8 bg-white/[0.04] p-4">
                <p className="text-xs uppercase tracking-[0.18em] text-slate-500">Cadência</p>
                <p className="mt-3 text-sm font-semibold text-white">{data.profile.cadence}</p>
              </div>
              <div className="rounded-[22px] border border-white/8 bg-white/[0.04] p-4">
                <p className="text-xs uppercase tracking-[0.18em] text-slate-500">Estado</p>
                <p className="mt-3 text-sm font-semibold text-white">{data.profile.readiness}</p>
              </div>
            </div>
          </Panel>

          <Panel className="border-white/10 bg-white/[0.04]" padding="spacious">
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04]">
                  <ShieldCheck className="h-5 w-5 text-signal-aqua" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-500">Privacidade em foco</p>
                  <h3 className="mt-2 font-display text-2xl font-semibold tracking-[-0.04em] text-white">
                    Base segura para relatos sensíveis
                  </h3>
                </div>
              </div>
              <div className="space-y-3">
                {data.privacyNotes.map((note) => (
                  <div key={note} className="rounded-[20px] border border-white/8 bg-white/[0.04] p-4 text-sm leading-7 text-slate-350">
                    {note}
                  </div>
                ))}
              </div>
            </div>
          </Panel>
        </div>
      </PageSection>

      <div className="grid gap-5 xl:grid-cols-2">
        {data.sections.map((section) => (
          <Panel key={section.id} className="border-white/10 bg-white/[0.04]" padding="spacious">
            <div className="space-y-5">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-500">{section.title}</p>
                <p className="mt-2 text-sm leading-7 text-slate-350">{section.description}</p>
              </div>

              <div className="space-y-3">
                {section.items.map((item) => (
                  <div
                    key={item.id}
                    className="flex flex-col gap-3 rounded-[22px] border border-white/8 bg-night-900/60 p-4 lg:flex-row lg:items-center lg:justify-between"
                  >
                    <div className="max-w-xl">
                      <p className="text-sm font-semibold text-white">{item.label}</p>
                      <p className="mt-2 text-sm leading-7 text-slate-350">{item.description}</p>
                    </div>

                    {item.type === 'toggle' ? (
                      <div
                        className={`inline-flex w-fit items-center rounded-full border px-3 py-2 text-xs font-semibold uppercase tracking-[0.18em] ${
                          item.enabled
                            ? 'border-signal-cyan/25 bg-signal-cyan/10 text-signal-cyan'
                            : 'border-white/10 bg-white/[0.04] text-slate-400'
                        }`}
                      >
                        {item.enabled ? 'Ligado' : 'Desligado'}
                      </div>
                    ) : (
                      <div className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm text-slate-300">
                        {item.value}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </Panel>
        ))}
      </div>
    </div>
  )
}
