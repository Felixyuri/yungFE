export interface UserProfile {
  name: string
  role: string
  region: string
  cadence: string
  readiness: string
  bio: string
  avatarInitials: string
}

export interface PreferenceItem {
  id: string
  label: string
  description: string
  type: 'toggle' | 'select'
  enabled?: boolean
  value?: string
  options?: string[]
}

export interface SettingsSection {
  id: string
  title: string
  description: string
  items: PreferenceItem[]
}

export interface SettingsData {
  profile: UserProfile
  sections: SettingsSection[]
  privacyNotes: string[]
}
