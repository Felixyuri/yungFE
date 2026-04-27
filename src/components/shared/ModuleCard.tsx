import { ArrowRight, LockKeyhole } from 'lucide-react'
import { Link } from 'react-router-dom'

import { Button } from '@/components/ui/Button'
import { buttonVariants } from '@/components/ui/button-variants'
import { Panel } from '@/components/ui/Panel'
import { StatusBadge } from '@/components/ui/StatusBadge'
import { cn } from '@/lib/utils'
import type { PlatformModule } from '@/types/modules'

interface ModuleCardProps {
  module: PlatformModule
}

export function ModuleCard({ module }: ModuleCardProps) {
  const isActive = Boolean(module.route && module.status === 'active')

  return (
    <Panel
      className="group relative overflow-hidden border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.06),rgba(255,255,255,0.03))]"
      padding="spacious"
      style={{
        backgroundImage: `linear-gradient(180deg, rgba(255,255,255,0.06), rgba(255,255,255,0.03)), radial-gradient(circle at top right, ${module.accentSoft}, transparent 48%)`,
      }}
    >
      <div
        className="pointer-events-none absolute right-0 top-0 h-44 w-44 rounded-full blur-3xl transition duration-300 group-hover:scale-110"
        style={{ backgroundColor: module.accent, opacity: 0.12 }}
      />
      <div className="relative flex h-full flex-col gap-8">
        <div className="space-y-4">
          <div className="flex items-start justify-between gap-3">
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-400">{module.category}</p>
              <div className="space-y-1">
                <h3 className="font-display text-2xl font-semibold tracking-[-0.04em] text-white">{module.name}</h3>
                <p className="text-sm font-medium text-slate-350">{module.readiness}</p>
              </div>
            </div>
            <StatusBadge tone={module.status} />
          </div>
          <p className="text-sm leading-7 text-slate-350">{module.description}</p>
        </div>

        <div className="space-y-3">
          {module.summaryPoints.map((point) => (
            <div key={point} className="flex items-start gap-3 text-sm leading-7 text-slate-300">
              <span
                className="mt-2 h-2 w-2 shrink-0 rounded-full"
                style={{ backgroundColor: module.accent }}
              />
              <span>{point}</span>
            </div>
          ))}
        </div>

        <div className="mt-auto">
          {isActive ? (
            <Link className={cn(buttonVariants({ variant: 'primary' }), 'w-full')} to={module.route ?? '/chat'}>
              Acessar módulo
              <ArrowRight className="h-4 w-4" />
            </Link>
          ) : (
            <Button className="w-full" size="default" variant="secondary">
              <LockKeyhole className="h-4 w-4" />
              Em breve
            </Button>
          )}
        </div>
      </div>
    </Panel>
  )
}
