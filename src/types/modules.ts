export type ModuleStatus = 'active' | 'preview' | 'coming_soon'

export interface PlatformModule {
  id: string
  name: string
  shortName: string
  description: string
  status: ModuleStatus
  category: string
  readiness: string
  accent: string
  accentSoft: string
  route?: string
  summaryPoints: string[]
}
