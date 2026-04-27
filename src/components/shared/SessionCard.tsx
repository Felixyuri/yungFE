import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'

import { Panel } from '@/components/ui/Panel'
import { StatusBadge } from '@/components/ui/StatusBadge'
import type { SessionRecord } from '@/types/sessions'
import { formatDate } from '@/utils/formatters'

interface SessionCardProps {
  session: SessionRecord
  compact?: boolean
}

export function SessionCard({ compact = false, session }: SessionCardProps) {
  return (
    <Link className="group block" to={`/history/${session.id}`}>
      <Panel
        className="h-full border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.06),rgba(255,255,255,0.03))] transition duration-200 group-hover:-translate-y-0.5 group-hover:border-white/16 group-hover:bg-white/[0.07]"
        padding={compact ? 'compact' : 'default'}
      >
        <div className="flex h-full flex-col gap-5">
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-500">{session.moduleName}</p>
              <h3 className="font-display text-xl font-semibold tracking-[-0.04em] text-white">{session.title}</h3>
            </div>
            <ArrowUpRight className="h-5 w-5 text-slate-500 transition group-hover:text-white" />
          </div>

          <p className="text-sm leading-7 text-slate-350">{session.summary}</p>

          <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-white/8 pt-4">
            <div className="flex flex-wrap gap-2">
              {session.tags.slice(0, compact ? 2 : 3).map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs font-medium text-slate-300"
                >
                  {tag}
                </span>
              ))}
            </div>
            <div className="flex items-center gap-3">
              <span className="text-xs uppercase tracking-[0.18em] text-slate-500">{formatDate(session.updatedAt)}</span>
              <StatusBadge tone={session.status} />
            </div>
          </div>
        </div>
      </Panel>
    </Link>
  )
}
