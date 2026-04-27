import { Search } from 'lucide-react'
import { useDeferredValue, useState } from 'react'

import { ApiErrorState } from '@/components/shared/ApiErrorState'
import { EmptyState } from '@/components/shared/EmptyState'
import { PageSection } from '@/components/shared/PageSection'
import { SessionCard } from '@/components/shared/SessionCard'
import { Panel } from '@/components/ui/Panel'
import { useSessionHistory } from '@/modules/history/hooks/useSessionHistory'

export function HistoryPage() {
  const { data: sessions = [], isError, isLoading, refetch } = useSessionHistory()
  const [search, setSearch] = useState('')
  const deferredSearch = useDeferredValue(search)

  const filteredSessions = sessions.filter((session) => {
    const term = deferredSearch.trim().toLowerCase()

    if (!term) {
      return true
    }

    return [session.title, session.summary, session.focus, ...session.tags].some((value) =>
      value.toLowerCase().includes(term),
    )
  })

  if (isLoading) {
    return (
      <div className="grid gap-5 lg:grid-cols-2">
        {Array.from({ length: 4 }).map((_, index) => (
          <Panel key={index} className="animate-pulse border-white/8 bg-white/[0.04]" padding="spacious">
            <div className="h-52 rounded-[22px] bg-white/[0.05]" />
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
        description="Cada sessão preserva contexto, síntese e pistas analíticas para que a jornada ganhe profundidade ao longo do tempo."
        eyebrow="Linha do tempo"
        title="Sessões anteriores"
      >
        <div className="section-grid">
          <Panel className="border-white/10 bg-white/[0.04]" padding="compact">
            <div className="flex items-center gap-3 rounded-[20px] border border-white/8 bg-night-900/70 px-4 py-3">
              <Search className="h-4 w-4 text-slate-500" />
              <input
                className="w-full bg-transparent text-sm text-slate-100 outline-none placeholder:text-slate-500"
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Buscar por sessão, foco ou tag..."
                value={search}
              />
            </div>
          </Panel>

          <Panel className="border-white/10 bg-white/[0.04]" padding="compact">
            <div className="grid grid-cols-3 gap-3">
              <div className="rounded-[20px] border border-white/8 bg-white/[0.04] p-4">
                <p className="text-xs uppercase tracking-[0.18em] text-slate-500">Total</p>
                <p className="mt-3 font-display text-3xl text-white">{sessions.length}</p>
              </div>
              <div className="rounded-[20px] border border-white/8 bg-white/[0.04] p-4">
                <p className="text-xs uppercase tracking-[0.18em] text-slate-500">Jung</p>
                <p className="mt-3 font-display text-3xl text-white">
                  {sessions.filter((session) => session.moduleId === 'jung').length}
                </p>
              </div>
              <div className="rounded-[20px] border border-white/8 bg-white/[0.04] p-4">
                <p className="text-xs uppercase tracking-[0.18em] text-slate-500">Em curso</p>
                <p className="mt-3 font-display text-3xl text-white">
                  {sessions.filter((session) => session.status === 'in_progress').length}
                </p>
              </div>
            </div>
          </Panel>
        </div>
      </PageSection>

      {filteredSessions.length ? (
        <div className="grid gap-5 xl:grid-cols-2">
          {filteredSessions.map((session) => (
            <SessionCard key={session.id} session={session} />
          ))}
        </div>
      ) : (
        <EmptyState
          actionLabel="Voltar ao núcleo Jung"
          actionTo="/chat"
          description="Nenhuma sessão corresponde ao filtro atual. Tente outro termo ou abra uma nova leitura."
          title="Nenhuma sessão encontrada"
        />
      )}
    </div>
  )
}
