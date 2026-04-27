import { cva, type VariantProps } from 'class-variance-authority'

import { cn } from '@/lib/utils'
import { formatStatusLabel } from '@/utils/formatters'

const badgeVariants = cva(
  'inline-flex items-center rounded-full border px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em]',
  {
    variants: {
      tone: {
        active: 'border-signal-cyan/30 bg-signal-cyan/12 text-signal-cyan',
        preview: 'border-signal-violet/30 bg-signal-violet/12 text-signal-violet',
        coming_soon: 'border-white/10 bg-white/[0.05] text-slate-300',
        completed: 'border-signal-aqua/28 bg-signal-aqua/12 text-signal-aqua',
        in_progress: 'border-signal-indigo/30 bg-signal-indigo/12 text-signal-indigo',
        needs_review: 'border-amber-300/25 bg-amber-300/10 text-amber-200',
      },
    },
  },
)

interface StatusBadgeProps extends VariantProps<typeof badgeVariants> {
  label?: string
  className?: string
}

export function StatusBadge({ className, label, tone }: StatusBadgeProps) {
  if (!tone) {
    return null
  }

  return <span className={cn(badgeVariants({ tone }), className)}>{label ?? formatStatusLabel(tone)}</span>
}
