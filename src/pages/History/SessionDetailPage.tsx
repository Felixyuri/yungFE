import { useParams } from 'react-router-dom'

import { ApiErrorState } from '@/components/shared/ApiErrorState'
import { EmptyState } from '@/components/shared/EmptyState'
import { PageSection } from '@/components/shared/PageSection'
import { Panel } from '@/components/ui/Panel'
import { StatusBadge } from '@/components/ui/StatusBadge'
import { InsightPanel } from '@/modules/analysis/components/InsightPanel'
import { ChatMessage } from '@/modules/chat/components/ChatMessage'
import { useSessionDetail } from '@/modules/history/hooks/useSessionHistory'
import { formatDate } from '@/utils/formatters'

export function SessionDetailPage() {
  const { sessionId } = useParams()
  const { data: session, isError, isLoading, refetch } = useSessionDetail(sessionId)

  if (isLoading) {
    return (
      <Panel className="animate-pulse border-white/8 bg-white/[0.04]" padding="spacious">
        <div className="h-[32rem] rounded-[24px] bg-white/[0.05]" />
      </Panel>
    )
  }

  if (isError) {
    return <ApiErrorState onRetry={() => void refetch()} />
  }

  if (!session) {
    return (
      <EmptyState
        actionLabel="Ir para o histórico"
        actionTo="/history"
        description="A sessão solicitada não foi encontrada no mock atual."
        title="Sessão indisponível"
      />
    )
  }

  return (
    <div className="section-grid items-start">
      <div className="space-y-6">
        <PageSection
          action={<StatusBadge tone={session.status} />}
          description={session.summary}
          eyebrow={session.moduleName}
          title={session.title}
        >
          <Panel className="border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.06),rgba(255,255,255,0.03))]" padding="spacious">
            <div className="grid gap-5 lg:grid-cols-3">
              <div className="rounded-[24px] border border-white/8 bg-night-900/60 p-5">
                <p className="text-xs uppercase tracking-[0.18em] text-slate-500">Última atualização</p>
                <p className="mt-3 text-sm font-semibold text-white">{formatDate(session.updatedAt)}</p>
              </div>
              <div className="rounded-[24px] border border-white/8 bg-night-900/60 p-5">
                <p className="text-xs uppercase tracking-[0.18em] text-slate-500">Foco</p>
                <p className="mt-3 text-sm font-semibold text-white">{session.focus}</p>
              </div>
              <div className="rounded-[24px] border border-white/8 bg-night-900/60 p-5">
                <p className="text-xs uppercase tracking-[0.18em] text-slate-500">Tags</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {session.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs font-medium text-slate-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </Panel>
        </PageSection>

        <Panel className="border-white/10 bg-white/[0.04]" padding="spacious">
          <div className="space-y-5">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-500">Conversa estruturada</p>
              <h3 className="mt-2 font-display text-2xl font-semibold tracking-[-0.04em] text-white">
                Leitura completa da sessão
              </h3>
            </div>
            <div className="space-y-4">
              {session.messages.map((message) => (
                <ChatMessage key={message.id} message={message} />
              ))}
            </div>
          </div>
        </Panel>
      </div>

      <div className="space-y-6">
        <InsightPanel
          description="Os sinais abaixo condensam a leitura principal que emergiu nesta sessão."
          insights={session.quickInsights}
          title="Síntese de sinais"
        />
        <Panel className="border-white/10 bg-white/[0.04]" padding="spacious">
          <div className="space-y-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-500">Linha da sessão</p>
              <h3 className="mt-2 font-display text-2xl font-semibold tracking-[-0.04em] text-white">Evolução interpretativa</h3>
            </div>
            <div className="space-y-3">
              {session.timeline.map((item, index) => (
                <div key={item.id} className="flex gap-3">
                  <div className="flex w-8 flex-col items-center">
                    <span className="mt-1 h-2.5 w-2.5 rounded-full bg-signal-violet" />
                    {index < session.timeline.length - 1 ? <span className="mt-2 h-full w-px bg-white/10" /> : null}
                  </div>
                  <div className="rounded-[20px] border border-white/8 bg-white/[0.04] p-4">
                    <p className="text-sm font-semibold text-white">{item.label}</p>
                    <p className="mt-2 text-sm leading-7 text-slate-350">{item.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Panel>
      </div>
    </div>
  )
}
