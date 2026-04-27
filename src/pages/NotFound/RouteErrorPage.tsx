import { AlertTriangle } from 'lucide-react'
import { isRouteErrorResponse, Link, useRouteError } from 'react-router-dom'

import { buttonVariants } from '@/components/ui/button-variants'
import { Panel } from '@/components/ui/Panel'
import { cn } from '@/lib/utils'

export function RouteErrorPage() {
  const error = useRouteError()

  const title = isRouteErrorResponse(error)
    ? `${error.status} ${error.statusText}`
    : 'Algo quebrou na renderização desta rota'

  const description =
    error instanceof Error
      ? error.message
      : 'Ocorreu um erro inesperado. A aplicação agora mostra uma tela controlada em vez do overlay cru.'

  return (
    <div className="flex min-h-screen items-center justify-center bg-night-950 px-4 text-slate-50">
      <Panel className="w-full max-w-2xl border-white/10 bg-white/[0.05]" padding="spacious">
        <div className="space-y-5">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-amber-300/20 bg-amber-300/10">
            <AlertTriangle className="h-6 w-6 text-amber-200" />
          </div>
          <div className="space-y-2">
            <p className="kicker">Route Error</p>
            <h1 className="font-display text-3xl font-semibold tracking-[-0.05em] text-white">{title}</h1>
            <p className="text-sm leading-7 text-slate-350">{description}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link className={cn(buttonVariants({ variant: 'primary' }))} to="/">
              Voltar ao dashboard
            </Link>
            <Link className={cn(buttonVariants({ variant: 'secondary' }))} to="/chat">
              Ir para o módulo Jung
            </Link>
          </div>
        </div>
      </Panel>
    </div>
  )
}
