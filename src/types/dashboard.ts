export interface DashboardStat {
  id: string
  label: string
  value: string
  change: string
  description: string
  accent: string
}

export interface DashboardHighlight {
  id: string
  title: string
  description: string
  metric: string
}

export interface JourneyStage {
  id: string
  title: string
  description: string
  state: 'completed' | 'current' | 'upcoming'
}

export interface DashboardOverview {
  heroTitle: string
  heroDescription: string
  stats: DashboardStat[]
  highlights: DashboardHighlight[]
  journey: JourneyStage[]
  recentSessionIds: string[]
}
