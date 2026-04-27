import type { PropsWithChildren } from 'react'
import { useEffect } from 'react'

import { API_UNAUTHORIZED_EVENT } from '@/services/api/client'
import { useAuthStore } from '@/store/auth-store'

export function AuthSessionProvider({ children }: PropsWithChildren) {
  const bootstrap = useAuthStore((state) => state.bootstrap)
  const logout = useAuthStore((state) => state.logout)

  useEffect(() => {
    void bootstrap()
  }, [bootstrap])

  useEffect(() => {
    window.addEventListener(API_UNAUTHORIZED_EVENT, logout)

    return () => {
      window.removeEventListener(API_UNAUTHORIZED_EVENT, logout)
    }
  }, [logout])

  return children
}
