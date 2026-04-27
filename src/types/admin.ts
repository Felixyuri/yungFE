export interface PromptVariable {
  id: string
  label: string
  token: string
  description: string
}

export interface PromptPreset {
  id: string
  name: string
  description: string
}

export interface PromptVersion {
  id: string
  label: string
  updatedAt: string
  editor: string
  summary: string
}

export interface PrePromptConfig {
  id: string
  scope: string
  module: string
  objective: string
  systemPrompt: string
  outputContract: string
  toneGuidelines: string[]
  guardrails: string[]
  variables: PromptVariable[]
  presets: PromptPreset[]
  versions: PromptVersion[]
}
