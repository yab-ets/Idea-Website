export type BuildComplexity = 'Simple' | 'Moderate' | 'Complex' | ''

export interface WizardData {
  conceptSummary: string
  targetUser: string
  corePain: string
  monetizationLogic: string
  buildComplexity: BuildComplexity
  validationNotes: string
}

export interface MonetizationModel {
  id: number
  name: string
  difficulty: number
  description: string
  expandedExplanation: string
  realWorldExample: string
}

export type AllProgress = Record<number, WizardData>

export interface WizardStep {
  key: keyof WizardData
  title: string
  description: string
  placeholder?: string
  isSelect?: boolean
  strictHint?: string
  /** Returns true if value passes strict validation */
  strictValidate?: (value: string) => boolean
}
