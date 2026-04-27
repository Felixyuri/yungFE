import { Panel } from '@/components/ui/Panel'
import type { ChatInsight } from '@/types/chat'

interface InsightPanelProps {
  title: string
  description: string
  insights: ChatInsight[]
}

const signalStyles = {
  high: 'bg-signal-cyan',
  medium: 'bg-signal-violet',
  emerging: 'bg-signal-aqua',
}

export function InsightPanel({ description, insights, title }: InsightPanelProps) {
  return (
    <Panel className="border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.06),rgba(255,255,255,0.03))]" padding="spacious">
      <div className="space-y-5">
        <div className="space-y-2">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-500">Insight Panel</p>
          <h3 className="font-display text-2xl font-semibold tracking-[-0.04em] text-white">{title}</h3>
          <p className="text-sm leading-7 text-slate-350">{description}</p>
        </div>

        <div className="space-y-3">
          {insights.map((insight) => (
            <div key={insight.id} className="surface-panel-muted p-4">
              <div className="mb-3 flex items-center gap-3">
                <span className={`h-2.5 w-2.5 rounded-full ${signalStyles[insight.signal]}`} />
                <p className="text-sm font-semibold text-white">{insight.title}</p>
              </div>
              <p className="text-sm leading-7 text-slate-350">{insight.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </Panel>
  )
}
