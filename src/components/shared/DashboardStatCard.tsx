import type { DashboardStat } from '@/types/dashboard'

import { Panel } from '@/components/ui/Panel'

interface DashboardStatCardProps {
  stat: DashboardStat
}

export function DashboardStatCard({ stat }: DashboardStatCardProps) {
  return (
    <Panel
      className="relative overflow-hidden border-white/8 bg-[linear-gradient(180deg,rgba(255,255,255,0.07),rgba(255,255,255,0.02))]"
      padding="spacious"
    >
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px"
        style={{ background: `linear-gradient(90deg, transparent, ${stat.accent}, transparent)` }}
      />
      <div className="space-y-5">
        <div className="flex items-start justify-between gap-3">
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-400">{stat.label}</p>
            <p className="font-display text-4xl font-semibold tracking-[-0.05em] text-white">{stat.value}</p>
          </div>
          <span
            className="h-3 w-3 rounded-full shadow-[0_0_24px_currentColor]"
            style={{ backgroundColor: stat.accent, color: stat.accent }}
          />
        </div>
        <div className="space-y-2">
          <p className="text-sm font-semibold text-slate-200">{stat.change}</p>
          <p className="text-sm leading-7 text-slate-400">{stat.description}</p>
        </div>
      </div>
    </Panel>
  )
}
