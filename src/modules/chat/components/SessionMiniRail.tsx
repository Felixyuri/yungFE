import { ArrowUpRight, Clock3, Layers3 } from 'lucide-react'
import { Link } from 'react-router-dom'

import { Panel } from '@/components/ui/Panel'
import { StatusBadge } from '@/components/ui/StatusBadge'
import type { SessionRecord } from '@/types/sessions'
import { formatDate } from '@/utils/formatters'

interface SessionMiniRailProps {
  currentSession: SessionRecord
  recentSessions: SessionRecord[]
}

export function SessionMiniRail({ currentSession, recentSessions }: SessionMiniRailProps) {
  return (
    <Panel className="border-white/10 bg-white/[0.04]" padding="default">
      <div className="space-y-5">
        <div className="space-y-2">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-500">Sessao atual</p>
          <h3 className="font-display text-xl font-semibold tracking-[-0.04em] text-white">{currentSession.title}</h3>
          <p className="text-sm leading-7 text-slate-350">{currentSession.summary}</p>
        </div>

        <div className="space-y-3">
          <div className="flex items-start gap-3 rounded-[18px] border border-white/8 bg-white/[0.04] p-4">
            <Layers3 className="mt-0.5 h-4 w-4 text-signal-violet" />
            <div className="space-y-1">
              <p className="text-sm font-semibold text-white">Foco atual</p>
              <p className="text-sm leading-7 text-slate-350">{currentSession.focus}</p>
            </div>
          </div>
          <div className="flex items-start gap-3 rounded-[18px] border border-white/8 bg-white/[0.04] p-4">
            <Clock3 className="mt-0.5 h-4 w-4 text-signal-cyan" />
            <div className="space-y-1">
              <p className="text-sm font-semibold text-white">Ultima atualizacao</p>
              <p className="text-sm leading-7 text-slate-350">{formatDate(currentSession.updatedAt)}</p>
            </div>
          </div>
          <div className="rounded-[18px] border border-white/8 bg-white/[0.04] p-4">
            <StatusBadge tone={currentSession.status} />
          </div>
        </div>

        <div className="space-y-3 border-t border-white/8 pt-4">
          <div className="flex items-center justify-between gap-3">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-500">Sessoes anteriores</p>
            <Link className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400 transition hover:text-white" to="/history">
              Ver historico
            </Link>
          </div>

          <div className="space-y-2">
            {recentSessions.length ? (
              recentSessions.map((session) => (
                <Link
                  key={session.id}
                  className="flex items-start justify-between gap-3 rounded-[18px] border border-white/8 bg-white/[0.04] p-4 transition hover:border-white/14 hover:bg-white/[0.07]"
                  to={`/history/${session.id}`}
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-white">{session.title}</p>
                    <p className="mt-1 text-xs uppercase tracking-[0.18em] text-slate-500">{formatDate(session.updatedAt)}</p>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-slate-500" />
                </Link>
              ))
            ) : (
              <div className="rounded-[18px] border border-dashed border-white/12 bg-white/[0.03] p-4 text-sm leading-7 text-slate-400">
                O historico ficara mais rico conforme novas sessoes forem acontecendo.
              </div>
            )}
          </div>
        </div>
      </div>
    </Panel>
  )
}
