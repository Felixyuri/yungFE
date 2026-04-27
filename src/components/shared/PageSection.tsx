import type { PropsWithChildren, ReactNode } from 'react'

import { cn } from '@/lib/utils'

interface PageSectionProps extends PropsWithChildren {
  eyebrow?: string
  title: string
  description?: string
  action?: ReactNode
  className?: string
}

export function PageSection({
  action,
  children,
  className,
  description,
  eyebrow,
  title,
}: PageSectionProps) {
  return (
    <section className={cn('space-y-5', className)}>
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-3xl space-y-3">
          {eyebrow ? <p className="kicker">{eyebrow}</p> : null}
          <div className="space-y-2">
            <h2 className="display-title">{title}</h2>
            {description ? <p className="max-w-2xl text-sm leading-7 text-slate-350">{description}</p> : null}
          </div>
        </div>
        {action ? <div className="shrink-0">{action}</div> : null}
      </div>
      {children}
    </section>
  )
}
