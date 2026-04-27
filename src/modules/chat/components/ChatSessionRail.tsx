import { Clock3, Layers3, Orbit } from 'lucide-react'

import { Panel } from '@/components/ui/Panel'
import type { SessionRecord } from '@/types/sessions'
import { formatDate, formatStatusLabel } from '@/utils/formatters'

interface ChatSessionRailProps {
  session: SessionRecord
}

export function ChatSessionRail({ session }: ChatSessionRailProps) {
  return (
    <Panel className="border-white/10 bg-white/[0.04]" padding="spacious">
      <div className="space-y-6">
        <div className="space-y-2">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-500">Mapa da sessão</p>
          <h3 className="font-display text-2xl font-semibold tracking-[-0.04em] text-white">{session.title}</h3>
          <p className="text-sm leading-7 text-slate-350">{session.summary}</p>
        </div>

        <div className="space-y-3">
          <div className="surface-panel-muted flex items-start gap-3 p-4">
            <Layers3 className="mt-0.5 h-4 w-4 text-signal-violet" />
            <div>
              <p className="text-sm font-semibold text-white">Foco simbólico</p>
              <p className="mt-1 text-sm leading-7 text-slate-350">{session.focus}</p>
            </div>
          </div>
          <div className="surface-panel-muted flex items-start gap-3 p-4">
            <Orbit className="mt-0.5 h-4 w-4 text-signal-cyan" />
            <div>
              <p className="text-sm font-semibold text-white">Status atual</p>
              <p className="mt-1 text-sm leading-7 text-slate-350">{formatStatusLabel(session.status)}</p>
            </div>
          </div>
          <div className="surface-panel-muted flex items-start gap-3 p-4">
            <Clock3 className="mt-0.5 h-4 w-4 text-signal-aqua" />
            <div>
              <p className="text-sm font-semibold text-white">Última atualização</p>
              <p className="mt-1 text-sm leading-7 text-slate-350">{formatDate(session.updatedAt)}</p>
            </div>
          </div>
        </div>

        <div className="space-y-2">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-500">Marcadores</p>
          <div className="flex flex-wrap gap-2">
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
  )
}
