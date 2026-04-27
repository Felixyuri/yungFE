import { ChevronLeft, ChevronRight, Layers3, X } from 'lucide-react'
import { NavLink } from 'react-router-dom'

import { Panel } from '@/components/ui/Panel'
import { cn } from '@/lib/utils'
import { navigationItems } from '@/modules/navigation/config/navigation'
import { useModuleCatalog } from '@/modules/platform/hooks/useModuleCatalog'
import { useUIStore } from '@/store/ui-store'

export function AppSidebar() {
  const isSidebarCollapsed = useUIStore((state) => state.isSidebarCollapsed)
  const isMobileNavOpen = useUIStore((state) => state.isMobileNavOpen)
  const toggleSidebar = useUIStore((state) => state.toggleSidebar)
  const closeMobileNav = useUIStore((state) => state.closeMobileNav)
  const { data: modules = [], isLoading: isModulesLoading } = useModuleCatalog()

  const activeModules = modules.filter((entry) => entry.status === 'active').length

  return (
    <>
      <div
        aria-hidden="true"
        className={cn(
          'fixed inset-0 z-40 bg-night-950/72 backdrop-blur-sm transition lg:hidden',
          isMobileNavOpen ? 'opacity-100' : 'pointer-events-none opacity-0',
        )}
        onClick={closeMobileNav}
      />

      <aside
        className={cn(
          'fixed inset-y-0 left-0 z-50 flex w-[18.5rem] flex-col border-r border-white/8 bg-night-925/92 px-4 py-5 backdrop-blur-2xl transition-all duration-300',
          isSidebarCollapsed && 'lg:w-[7rem]',
          isMobileNavOpen ? 'translate-x-0' : 'max-lg:-translate-x-full',
        )}
      >
        <div className="flex items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/12 bg-[linear-gradient(135deg,rgba(139,125,255,0.2),rgba(83,194,255,0.14))] shadow-[0_12px_40px_rgba(83,194,255,0.1)]">
              <Layers3 className="h-5 w-5 text-signal-cyan" />
            </div>
            {!isSidebarCollapsed ? (
              <div className="min-w-0">
                <p className="font-display text-lg font-semibold tracking-[-0.04em] text-white">NovoJung</p>
                <p className="text-xs uppercase tracking-[0.2em] text-slate-500">Plataforma modular</p>
              </div>
            ) : null}
          </div>

          <button
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-slate-300 transition hover:bg-white/[0.08] lg:hidden"
            onClick={closeMobileNav}
            type="button"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-8 flex flex-1 flex-col gap-6 overflow-y-auto">
          <nav className="space-y-2">
            {navigationItems.map((item) => (
              <NavLink
                key={item.to}
                className={({ isActive }) =>
                  cn(
                    'group flex items-center gap-3 rounded-2xl border border-transparent px-3 py-3 text-sm transition',
                    isActive
                      ? 'border-white/10 bg-[linear-gradient(135deg,rgba(139,125,255,0.18),rgba(83,194,255,0.1))] text-white'
                      : 'text-slate-350 hover:border-white/8 hover:bg-white/[0.04] hover:text-white',
                    isSidebarCollapsed && 'justify-center px-0',
                  )
                }
                end={item.to === '/'}
                to={item.to}
              >
                <item.icon className="h-5 w-5 shrink-0" />
                {!isSidebarCollapsed ? (
                  <div className="min-w-0">
                    <p className="font-medium">{item.label}</p>
                    <p className="truncate text-xs text-slate-500 transition group-hover:text-slate-400">{item.description}</p>
                  </div>
                ) : null}
              </NavLink>
            ))}
          </nav>

          {!isSidebarCollapsed ? (
            <Panel className="border-white/10 bg-white/[0.04]" padding="compact">
              <div className="space-y-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-500">Acesso administrativo</p>
                  <p className="mt-2 text-sm leading-7 text-slate-350">
                    O admin pode ajustar pre-prompt, tom, guardrails e contrato de saida sem mexer na interface principal.
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-2xl border border-white/8 bg-white/[0.04] p-3">
                    <p className="text-xs uppercase tracking-[0.18em] text-slate-500">Ativos</p>
                    {isModulesLoading ? (
                      <div className="mt-3 h-8 w-10 animate-pulse rounded-full bg-white/10" />
                    ) : (
                      <p className="mt-2 font-display text-2xl text-white">{activeModules}</p>
                    )}
                  </div>
                  <div className="rounded-2xl border border-white/8 bg-white/[0.04] p-3">
                    <p className="text-xs uppercase tracking-[0.18em] text-slate-500">Roadmap</p>
                    {isModulesLoading ? (
                      <div className="mt-3 h-8 w-10 animate-pulse rounded-full bg-white/10" />
                    ) : (
                      <p className="mt-2 font-display text-2xl text-white">{modules.length}</p>
                    )}
                  </div>
                </div>
              </div>
            </Panel>
          ) : null}
        </div>

        <button
          className="mt-4 hidden h-11 items-center justify-center gap-2 rounded-2xl border border-white/10 bg-white/[0.04] text-sm font-medium text-slate-300 transition hover:bg-white/[0.08] hover:text-white lg:flex"
          onClick={toggleSidebar}
          type="button"
        >
          {isSidebarCollapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
          {!isSidebarCollapsed ? 'Recolher' : null}
        </button>
      </aside>
    </>
  )
}
