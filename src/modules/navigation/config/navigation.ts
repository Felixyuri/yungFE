import type { LucideIcon } from 'lucide-react'
import { Blocks, BrainCircuit, History, LayoutDashboard, Settings2, WandSparkles } from 'lucide-react'

export interface NavigationItem {
  label: string
  description: string
  to: string
  icon: LucideIcon
}

export const navigationItems: NavigationItem[] = [
  {
    label: 'Dashboard',
    description: 'Visao geral da jornada',
    to: '/',
    icon: LayoutDashboard,
  },
  {
    label: 'Conversacao IA',
    description: 'Nucleo analitico Jung',
    to: '/chat',
    icon: BrainCircuit,
  },
  {
    label: 'Historico',
    description: 'Sessoes e continuidade',
    to: '/history',
    icon: History,
  },
  {
    label: 'Modulos',
    description: 'Arquitetura expansivel',
    to: '/modules',
    icon: Blocks,
  },
  {
    label: 'Configuracoes',
    description: 'Preferencias e privacidade',
    to: '/settings',
    icon: Settings2,
  },
  {
    label: 'Pre-Prompt IA',
    description: 'Modulo admin do motor',
    to: '/admin/pre-prompt',
    icon: WandSparkles,
  },
]
