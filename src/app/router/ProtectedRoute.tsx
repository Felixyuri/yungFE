import type { PropsWithChildren } from 'react'
import { Navigate, useLocation } from 'react-router-dom'

import { Panel } from '@/components/ui/Panel'
import { useAuthStore } from '@/store/auth-store'

export function ProtectedRoute({ children }: PropsWithChildren) {
  const location = useLocation()
  const status = useAuthStore((state) => state.status)

  if (status === 'checking') {
    return (
      <div className="flex min-h-screen items-center justify-center bg-night-950 px-4 text-slate-50">
        <Panel className="w-full max-w-md animate-pulse border-white/10 bg-white/[0.04]" padding="spacious">
          <div className="space-y-5">
            <div className="h-4 w-32 rounded-full bg-white/10" />
            <div className="h-9 w-64 rounded-full bg-white/10" />
            <div className="h-24 rounded-[24px] bg-white/[0.06]" />
          </div>
        </Panel>
      </div>
    )
  }

  if (status !== 'authenticated') {
    return <Navigate replace state={{ from: location }} to="/login" />
  }

  return children
}
