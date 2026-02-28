import { useState } from 'react'
import { WizardData } from '../types'

const MONETIZATION_KEYWORDS = /\$|pric|payment|pay\b|fee\b|charge|revenue|monetiz|subscri|purchase|cost\b|buy\b|billing|invoice|rate\b|tier|plan\b/i

interface StepDef {
  key: keyof WizardData
  title: string
  emoji: string
  description: string
  placeholder?: string
  isComplexity?: true
  strictValidate?: (v: string) => boolean
  strictError?: string
}

const STEPS: StepDef[] = [
  {
    key: 'conceptSummary',
    title: 'Concept Summary',
    emoji: '💡',
    description: 'Describe your app idea for this monetization model in 2–3 sentences. What does it do?',
    placeholder: 'e.g., A time-tracking tool for freelancers that automatically detects billable work and generates invoices. It uses AI to categorize tasks and syncs with popular calendar apps...',
  },
  {
    key: 'targetUser',
    title: 'Target User',
    emoji: '🎯',
    description: 'Who exactly is this for? The more specific, the better. Avoid "everyone".',
    placeholder: 'e.g., Freelance UX designers aged 25–40 who juggle 3+ clients at once and currently track time in spreadsheets or not at all...',
  },
  {
    key: 'corePain',
    title: 'Core Pain',
    emoji: '🔥',
    description: 'What specific problem does this solve? Quantify the pain where possible.',
    placeholder: 'e.g., Freelancers lose an estimated 15–20% of billable revenue due to forgotten time entries. Manual tracking is tedious and breaks their flow...',
  },
  {
    key: 'monetizationLogic',
    title: 'Monetization Logic',
    emoji: '💰',
    description: 'Exactly how does money change hands? Include a specific price point or payment trigger.',
    placeholder: 'e.g., Users pay $12/month for up to 5 active clients. Above 5 clients, $2/month per additional client. Annual billing saves 20%...',
    strictValidate: (v) => MONETIZATION_KEYWORDS.test(v),
    strictError: 'Must include a pricing detail or payment trigger (e.g., $, "per month", fee, subscription rate).',
  },
  {
    key: 'buildComplexity',
    title: 'Build Complexity',
    emoji: '⚙️',
    description: 'Estimate the effort to build an MVP. This is required before completing the model.',
    isComplexity: true,
  },
  {
    key: 'validationNotes',
    title: 'Validation Notes',
    emoji: '✅',
    description: 'What assumptions must be tested before building? What could kill this idea?',
    placeholder: 'e.g., Must validate that freelancers will pay for a dedicated tool vs. just using Toggl free tier. Need to confirm calendar API access is reliable enough. Risk: market may be saturated...',
  },
]

type NonEmptyComplexity = 'Simple' | 'Moderate' | 'Complex'
const COMPLEXITY_OPTIONS: NonEmptyComplexity[] = ['Simple', 'Moderate', 'Complex']

const COMPLEXITY_META: Record<NonEmptyComplexity, { color: string; hint: string }> = {
  Simple: { color: 'bg-emerald-600 border-emerald-500', hint: 'MVP in days to a couple weeks' },
  Moderate: { color: 'bg-amber-600 border-amber-500', hint: 'MVP in weeks to 2 months' },
  Complex: { color: 'bg-red-700 border-red-600', hint: 'MVP in 2+ months, many moving parts' },
}

interface WizardPanelProps {
  data: WizardData
  strictMode: boolean
  onFieldChange: (field: keyof WizardData, value: string) => void
}

export default function WizardPanel({ data, strictMode, onFieldChange }: WizardPanelProps) {
  const [currentStep, setCurrentStep] = useState(0)

  const step = STEPS[currentStep]
  const isFirst = currentStep === 0
  const isLast = currentStep === STEPS.length - 1
  const currentValue = data[step.key] as string

  function stepPasses(idx: number): boolean {
    const s = STEPS[idx]
    const val = (data[s.key] as string).trim()
    if (!val) return false
    if (s.strictValidate && !s.strictValidate(val)) return false
    return true
  }

  const currentPasses = stepPasses(currentStep)
  const canAdvance = !strictMode || currentPasses

  // strict error to show inline
  const strictError =
    strictMode && currentValue.trim().length > 0 && step.strictValidate && !step.strictValidate(currentValue)
      ? step.strictError
      : null

  // For completion: in strict mode, buildComplexity must be set
  const canComplete =
    !strictMode || (currentPasses && (data.buildComplexity !== '' || !STEPS.some((s) => s.isComplexity)))

  function handleNext() {
    if (canAdvance && !isLast) setCurrentStep((s) => s + 1)
  }

  function handlePrev() {
    if (!isFirst) setCurrentStep((s) => s - 1)
  }

  function handleStepClick(idx: number) {
    // Can always go back; forward only if not in strict mode or previous steps pass
    if (idx <= currentStep) {
      setCurrentStep(idx)
    } else if (!strictMode) {
      setCurrentStep(idx)
    } else {
      // In strict mode: can only advance to idx if all steps before idx pass
      const allPass = Array.from({ length: idx }, (_, i) => i).every((i) => stepPasses(i))
      if (allPass) setCurrentStep(idx)
    }
  }

  const allDone = STEPS.every((_, i) => stepPasses(i))

  return (
    <div className="rounded-xl border border-slate-800 bg-slate-900 overflow-hidden">
      {/* Step indicator */}
      <div className="px-5 pt-4 pb-3 border-b border-slate-800">
        <div className="flex items-center gap-1.5">
          {STEPS.map((s, i) => {
            const done = stepPasses(i)
            const active = i === currentStep
            return (
              <button
                key={i}
                onClick={() => handleStepClick(i)}
                title={s.title}
                className={`flex items-center justify-center rounded-full text-xs font-bold transition-all focus:outline-none ${
                  active
                    ? 'w-7 h-7 bg-orange-500 text-white ring-2 ring-orange-500/30'
                    : done
                    ? 'w-6 h-6 bg-emerald-600 text-white hover:bg-emerald-500'
                    : 'w-6 h-6 bg-slate-800 text-slate-500 hover:bg-slate-700 hover:text-slate-300'
                }`}
              >
                {done && !active ? (
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                ) : (
                  i + 1
                )}
              </button>
            )
          })}

          <div className="ml-auto text-xs text-slate-500">
            Step {currentStep + 1} / {STEPS.length}
          </div>
        </div>
      </div>

      {/* Step content */}
      <div className="px-5 py-5">
        <div className="flex items-center gap-2 mb-1">
          <span className="text-lg leading-none">{step.emoji}</span>
          <h2 className="text-base font-semibold text-white">{step.title}</h2>
          {strictMode && (
            <span className="text-xs text-orange-400/70 font-medium ml-1">required</span>
          )}
        </div>
        <p className="text-xs text-slate-400 mb-4 leading-relaxed">{step.description}</p>

        {step.isComplexity ? (
          <div className="grid grid-cols-3 gap-3">
            {COMPLEXITY_OPTIONS.map((opt) => {
              const meta = COMPLEXITY_META[opt as NonEmptyComplexity]
              const isSelected = data.buildComplexity === opt
              return (
                <button
                  key={opt}
                  onClick={() => onFieldChange('buildComplexity', opt)}
                  className={`rounded-lg border-2 p-3 text-left transition-all ${
                    isSelected
                      ? `${meta.color} text-white`
                      : 'bg-slate-800 border-slate-700 text-slate-300 hover:border-slate-600'
                  }`}
                >
                  <div className="font-semibold text-sm mb-1">{opt}</div>
                  <div className={`text-xs ${isSelected ? 'text-white/70' : 'text-slate-500'}`}>
                    {meta.hint}
                  </div>
                </button>
              )
            })}
          </div>
        ) : (
          <textarea
            value={currentValue}
            onChange={(e) => onFieldChange(step.key, e.target.value)}
            placeholder={step.placeholder}
            rows={6}
            className="w-full rounded-lg bg-slate-800 border border-slate-700 px-4 py-3 text-sm text-slate-100 placeholder-slate-600 focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500/30 resize-none transition-colors leading-relaxed"
          />
        )}

        {/* Strict error */}
        {strictError && (
          <div className="mt-2 flex items-start gap-1.5 text-xs text-red-400">
            <svg className="w-3.5 h-3.5 mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            {strictError}
          </div>
        )}

        {/* Strict mode — field required hint */}
        {strictMode && !currentValue && !step.isComplexity && (
          <p className="mt-2 text-xs text-slate-600 italic">Fill this field to unlock the next step.</p>
        )}
        {strictMode && step.isComplexity && !data.buildComplexity && (
          <p className="mt-3 text-xs text-slate-600 italic">Select a complexity to unlock the next step.</p>
        )}

        {/* Character count for text fields */}
        {!step.isComplexity && currentValue && (
          <div className="mt-1.5 text-xs text-slate-600 text-right">{currentValue.length} chars</div>
        )}
      </div>

      {/* Navigation */}
      <div className="px-5 pb-5 flex items-center justify-between gap-3">
        <button
          onClick={handlePrev}
          disabled={isFirst}
          className="px-4 py-2 rounded-lg border border-slate-700 text-sm text-slate-300 hover:bg-slate-800 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
        >
          ← Prev
        </button>

        <div className="flex-1 flex justify-center">
          {allDone && (
            <span className="text-xs text-emerald-400 font-medium flex items-center gap-1">
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
              </svg>
              All fields complete!
            </span>
          )}
        </div>

        {isLast ? (
          <button
            disabled={!canComplete}
            className={`px-5 py-2 rounded-lg text-sm font-semibold transition-colors ${
              canComplete
                ? 'bg-emerald-600 hover:bg-emerald-500 text-white'
                : 'bg-slate-800 text-slate-500 cursor-not-allowed'
            }`}
            title={!canComplete && strictMode ? 'Ensure all fields are complete (strict mode)' : undefined}
          >
            ✓ Mark Complete
          </button>
        ) : (
          <button
            onClick={handleNext}
            disabled={!canAdvance}
            title={!canAdvance && strictMode ? 'Fill this step to advance (strict mode)' : undefined}
            className={`px-4 py-2 rounded-lg text-sm font-semibold transition-colors ${
              canAdvance
                ? 'bg-orange-500 hover:bg-orange-600 text-white'
                : 'bg-slate-800 text-slate-500 cursor-not-allowed'
            }`}
          >
            Next →
          </button>
        )}
      </div>
    </div>
  )
}
