import { TriangleAlert } from 'lucide-react'

import { Button } from '@/components/ui/Button'
import { Panel } from '@/components/ui/Panel'

interface ApiErrorStateProps {
  title?: string
  description?: string
  onRetry?: () => void
}

export function ApiErrorState({
  description = 'Verifique se o backend NestJS esta rodando e tente novamente.',
  onRetry,
  title = 'Nao foi possivel carregar os dados',
}: ApiErrorStateProps) {
  return (
    <Panel className="border-red-400/20 bg-red-400/10" padding="spacious">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-red-300/20 bg-red-300/10">
            <TriangleAlert className="h-5 w-5 text-red-100" />
          </div>
          <div>
            <h3 className="font-display text-2xl font-semibold tracking-[-0.04em] text-white">{title}</h3>
            <p className="mt-2 text-sm leading-7 text-red-100/85">{description}</p>
          </div>
        </div>
        {onRetry ? (
          <Button onClick={onRetry} type="button" variant="secondary">
            Tentar novamente
          </Button>
        ) : null}
      </div>
    </Panel>
  )
}
