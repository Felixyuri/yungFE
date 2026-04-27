import type { DashboardHighlight } from '@/types/dashboard'

interface AnalysisHighlightsProps {
  highlights: DashboardHighlight[]
}

export function AnalysisHighlights({ highlights }: AnalysisHighlightsProps) {
  return (
    <div className="grid gap-4">
      {highlights.map((highlight) => (
        <div key={highlight.id} className="rounded-[22px] border border-white/8 bg-white/[0.04] p-5">
          <div className="flex items-center justify-between gap-3">
            <p className="text-sm font-semibold text-white">{highlight.title}</p>
            <span className="rounded-full border border-white/10 bg-white/[0.05] px-3 py-1 text-[11px] uppercase tracking-[0.18em] text-slate-300">
              {highlight.metric}
            </span>
          </div>
          <p className="mt-3 text-sm leading-7 text-slate-350">{highlight.description}</p>
        </div>
      ))}
    </div>
  )
}
