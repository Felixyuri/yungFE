import { Panel } from '@/components/ui/Panel'
import type { ChatInsight } from '@/types/chat'

interface QuickInsightPanelProps {
  insights: ChatInsight[]
}

const signalStyles = {
  high: 'bg-signal-cyan',
  medium: 'bg-signal-violet',
  emerging: 'bg-signal-aqua',
}

export function QuickInsightPanel({ insights }: QuickInsightPanelProps) {
  return (
    <Panel className="border-white/10 bg-white/[0.04]" padding="default">
      <div className="space-y-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-500">Insights rapidos</p>
          <p className="mt-2 text-sm leading-7 text-slate-350">
            Sinais curtos para complementar a leitura, sem competir com o relatorio principal.
          </p>
        </div>

        {insights.length ? (
          <div className="space-y-3">
            {insights.map((insight) => (
              <div key={insight.id} className="rounded-[18px] border border-white/8 bg-white/[0.04] p-4">
                <div className="flex items-center gap-3">
                  <span className={`h-2.5 w-2.5 rounded-full ${signalStyles[insight.signal]}`} />
                  <p className="text-sm font-semibold text-white">{insight.title}</p>
                </div>
                <p className="mt-2 text-sm leading-7 text-slate-350">{insight.detail}</p>
              </div>
            ))}
          </div>
        ) : (
          <div className="rounded-[18px] border border-dashed border-white/12 bg-white/[0.03] p-4 text-sm leading-7 text-slate-400">
            Os insights aparecerao depois da primeira analise gerada.
          </div>
        )}
      </div>
    </Panel>
  )
}
