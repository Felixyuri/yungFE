import { LogOut, Menu, Sparkles, UserRound } from 'lucide-react'
import { Link } from 'react-router-dom'

import { Button } from '@/components/ui/Button'
import { buttonVariants } from '@/components/ui/button-variants'
import { usePageMeta } from '@/hooks/usePageMeta'
import { queryClient } from '@/lib/query-client'
import { cn } from '@/lib/utils'
import { useAuthStore } from '@/store/auth-store'
import { useUIStore } from '@/store/ui-store'

export function AppHeader() {
  const { badge, description, eyebrow, title } = usePageMeta()
  const openMobileNav = useUIStore((state) => state.openMobileNav)
  const user = useAuthStore((state) => state.user)
  const logout = useAuthStore((state) => state.logout)

  function handleLogout() {
    logout()
    queryClient.clear()
  }

  return (
    <header className="sticky top-0 z-30 border-b border-white/8 bg-night-950/72 backdrop-blur-2xl">
      <div className="mx-auto flex w-full max-w-[1580px] items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex items-start gap-3">
          <Button className="lg:hidden" onClick={openMobileNav} size="icon" variant="secondary">
            <Menu className="h-5 w-5" />
          </Button>

          <div className="space-y-1">
            <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-slate-500">{eyebrow}</p>
            <div className="flex flex-wrap items-center gap-3">
              <h1 className="font-display text-2xl font-semibold tracking-[-0.05em] text-white">{title}</h1>
              {badge ? (
                <span className="rounded-full border border-signal-cyan/20 bg-signal-cyan/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-signal-cyan">
                  {badge}
                </span>
              ) : null}
            </div>
            <p className="max-w-2xl text-sm text-slate-400">{description}</p>
          </div>
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          {user ? (
            <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm text-slate-300">
              <UserRound className="h-4 w-4 text-signal-cyan" />
              <span className="max-w-36 truncate">{user.name}</span>
            </div>
          ) : null}
          <Link className={cn(buttonVariants({ variant: 'primary' }))} to="/modules">
            <Sparkles className="h-4 w-4" />
            Ver stack modular
          </Link>
          <Button onClick={handleLogout} size="icon" title="Sair" type="button" variant="secondary">
            <LogOut className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </header>
  )
}
