import { cva, type VariantProps } from 'class-variance-authority'
import type { HTMLAttributes } from 'react'

import { cn } from '@/lib/utils'

const panelVariants = cva('surface-panel', {
  variants: {
    padding: {
      default: 'p-6',
      compact: 'p-4',
      spacious: 'p-8',
      flush: 'p-0',
    },
  },
  defaultVariants: {
    padding: 'default',
  },
})

type PanelProps = HTMLAttributes<HTMLDivElement> & VariantProps<typeof panelVariants>

export function Panel({ className, padding, ...props }: PanelProps) {
  return <div className={cn(panelVariants({ padding }), className)} {...props} />
}
