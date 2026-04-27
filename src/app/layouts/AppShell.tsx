import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'

import { AppHeader } from '@/components/layout/AppHeader'
import { AppSidebar } from '@/components/layout/AppSidebar'
import { cn } from '@/lib/utils'
import { useUIStore } from '@/store/ui-store'

export function AppShell() {
  const pathname = useLocation().pathname
  const isSidebarCollapsed = useUIStore((state) => state.isSidebarCollapsed)

  useEffect(() => {
    useUIStore.getState().closeMobileNav()
  }, [pathname])

  return (
    <div className="relative min-h-screen overflow-hidden bg-night-950 text-slate-50">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-[12%] top-16 h-72 w-72 rounded-full bg-[radial-gradient(circle,_rgba(139,125,255,0.28),_transparent_70%)] blur-3xl" />
        <div className="absolute bottom-8 right-[14%] h-80 w-80 rounded-full bg-[radial-gradient(circle,_rgba(83,194,255,0.18),_transparent_72%)] blur-3xl" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.02),transparent_14%),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(0deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[length:100%_100%,72px_72px,72px_72px] opacity-25" />
      </div>

      <AppSidebar />

      <div
        className={cn(
          'relative min-h-screen transition-[padding] duration-300 lg:pl-[18.5rem]',
          isSidebarCollapsed && 'lg:pl-[7rem]',
        )}
      >
        <AppHeader />

        <main className="px-4 pb-10 pt-6 sm:px-6 lg:px-8">
          <div className="mx-auto flex w-full max-w-[1580px] flex-col gap-8">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  )
}
