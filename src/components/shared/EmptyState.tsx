import { Compass } from 'lucide-react'
import { Link } from 'react-router-dom'

import { buttonVariants } from '@/components/ui/button-variants'
import { Panel } from '@/components/ui/Panel'
import { cn } from '@/lib/utils'

interface EmptyStateProps {
  title: string
  description: string
  actionLabel?: string
  actionTo?: string
}

export function EmptyState({ actionLabel, actionTo, description, title }: EmptyStateProps) {
  return (
    <Panel className="border-dashed border-white/14 bg-white/[0.03] text-center" padding="spacious">
      <div className="mx-auto flex max-w-xl flex-col items-center gap-4">
        <div className="flex h-16 w-16 items-center justify-center rounded-full border border-white/12 bg-white/[0.04]">
          <Compass className="h-7 w-7 text-slate-200" />
        </div>
        <div className="space-y-2">
          <h3 className="font-display text-2xl font-semibold tracking-[-0.04em] text-white">{title}</h3>
          <p className="text-sm leading-7 text-slate-400">{description}</p>
        </div>
        {actionLabel && actionTo ? (
          <Link className={cn(buttonVariants({ variant: 'primary' }))} to={actionTo}>
            {actionLabel}
          </Link>
        ) : null}
      </div>
    </Panel>
  )
}
