import { WizardData } from '../types'

const MONETIZATION_KEYWORDS = /\$|pric|payment|pay\b|fee\b|charge|revenue|monetiz|subscri|purchase|cost\b|buy\b|billing|invoice|rate\b|tier|plan\b/i

interface Check {
  label: string
  status: 'ok' | 'warn' | 'missing'
  hint?: string
}

function analyze(data: WizardData): Check[] {
  const checks: Check[] = []

  // 1. Concept Summary
  const concept = data.conceptSummary.trim()
  if (!concept) {
    checks.push({ label: 'Concept Summary', status: 'missing', hint: 'Add a 2–3 sentence description of your app idea.' })
  } else if (concept.length < 40) {
    checks.push({ label: 'Concept Summary', status: 'warn', hint: `Too brief (${concept.length} chars). Expand to at least 40 characters.` })
  } else {
    checks.push({ label: 'Concept Summary', status: 'ok' })
  }

  // 2. Target User
  const targetUser = data.targetUser.trim()
  if (!targetUser) {
    checks.push({ label: 'Target User', status: 'missing', hint: 'Specify who exactly this is for. Avoid "everyone".' })
  } else if (targetUser.length < 30) {
    checks.push({ label: 'Target User', status: 'warn', hint: `Too vague (${targetUser.length} chars). Be more specific.` })
  } else {
    checks.push({ label: 'Target User', status: 'ok' })
  }

  // 3. Core Pain
  const pain = data.corePain.trim()
  if (!pain) {
    checks.push({ label: 'Core Pain', status: 'missing', hint: 'Describe the specific problem this solves.' })
  } else if (pain.length < 40) {
    checks.push({ label: 'Core Pain', status: 'warn', hint: `Pain description is short (${pain.length} chars). Quantify the impact if possible.` })
  } else {
    checks.push({ label: 'Core Pain', status: 'ok' })
  }

  // 4. Monetization Logic
  const mono = data.monetizationLogic.trim()
  if (!mono) {
    checks.push({ label: 'Monetization Logic', status: 'missing', hint: 'Explain exactly how money changes hands — include a price or payment trigger.' })
  } else if (!MONETIZATION_KEYWORDS.test(mono)) {
    checks.push({ label: 'Monetization Logic', status: 'warn', hint: 'Logic doesn\'t mention a price point or payment trigger. Add "$", "per month", "fee", etc.' })
  } else if (mono.length < 50) {
    checks.push({ label: 'Monetization Logic', status: 'warn', hint: `Too brief (${mono.length} chars). Add more detail on pricing tiers or triggers.` })
  } else {
    checks.push({ label: 'Monetization Logic', status: 'ok' })
  }

  // 5. Build Complexity
  if (!data.buildComplexity) {
    checks.push({ label: 'Build Complexity', status: 'missing', hint: 'Select Simple, Moderate, or Complex to estimate build effort.' })
  } else {
    checks.push({ label: 'Build Complexity', status: 'ok' })
  }

  // 6. Validation Notes
  const val = data.validationNotes.trim()
  if (!val) {
    checks.push({ label: 'Validation Notes', status: 'missing', hint: 'List key assumptions to test before building — what could kill this idea?' })
  } else if (val.length < 40) {
    checks.push({ label: 'Validation Notes', status: 'warn', hint: `Validation notes are light (${val.length} chars). Add risks or tests you need to run.` })
  } else {
    checks.push({ label: 'Validation Notes', status: 'ok' })
  }

  return checks
}

interface NextStepsPanelProps {
  data: WizardData
  modelName: string
  strictMode: boolean
}

export default function NextStepsPanel({ data, modelName, strictMode }: NextStepsPanelProps) {
  const checks = analyze(data)
  const okCount = checks.filter((c) => c.status === 'ok').length
  const totalCount = checks.length
  const allOk = okCount === totalCount

  const issues = checks.filter((c) => c.status !== 'ok')

  return (
    <div className="rounded-xl border border-slate-800 bg-slate-900 overflow-hidden">
      <div className="px-4 pt-4 pb-3 border-b border-slate-800">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-semibold text-white">Next Steps</h3>
          <span
            className={`text-xs font-medium px-2 py-0.5 rounded-full ${
              allOk
                ? 'bg-emerald-900/50 text-emerald-400 border border-emerald-800/50'
                : 'bg-slate-800 text-slate-400'
            }`}
          >
            {okCount}/{totalCount}
          </span>
        </div>
        <p className="text-xs text-slate-500 mt-0.5">{modelName}</p>
      </div>

      <div className="px-4 py-3 space-y-2">
        {allOk ? (
          <div className="flex flex-col items-center py-4 gap-2 text-center">
            <span className="text-2xl">🎉</span>
            <p className="text-sm font-medium text-emerald-400">Model complete!</p>
            <p className="text-xs text-slate-500">All 6 sections are filled. Move to the next model.</p>
          </div>
        ) : (
          <>
            {/* Issues list */}
            {issues.length > 0 && (
              <div className="space-y-1.5">
                {issues.map((check) => (
                  <div
                    key={check.label}
                    className={`rounded-lg p-2.5 ${
                      check.status === 'missing'
                        ? 'bg-red-950/40 border border-red-900/40'
                        : 'bg-amber-950/30 border border-amber-900/30'
                    }`}
                  >
                    <div className="flex items-center gap-1.5 mb-1">
                      <span className="text-xs">
                        {check.status === 'missing' ? '🔴' : '🟡'}
                      </span>
                      <span
                        className={`text-xs font-semibold ${
                          check.status === 'missing' ? 'text-red-400' : 'text-amber-400'
                        }`}
                      >
                        {check.label}
                      </span>
                    </div>
                    {check.hint && (
                      <p className="text-xs text-slate-400 leading-relaxed pl-4">{check.hint}</p>
                    )}
                  </div>
                ))}
              </div>
            )}

            {/* Completed fields summary */}
            {okCount > 0 && (
              <div className="pt-1">
                <div className="text-xs text-slate-600 mb-1.5">Completed:</div>
                <div className="flex flex-wrap gap-1">
                  {checks
                    .filter((c) => c.status === 'ok')
                    .map((c) => (
                      <span
                        key={c.label}
                        className="text-xs bg-emerald-900/30 text-emerald-500 border border-emerald-900/50 rounded px-1.5 py-0.5"
                      >
                        ✓ {c.label}
                      </span>
                    ))}
                </div>
              </div>
            )}
          </>
        )}
      </div>

      {/* Strict mode indicator */}
      {strictMode && (
        <div className="px-4 pb-3 pt-1 border-t border-slate-800">
          <div className="flex items-center gap-1.5">
            <div className="w-1.5 h-1.5 rounded-full bg-orange-500" />
            <span className="text-xs text-orange-400/70">Strict Mode enforcing field requirements</span>
          </div>
        </div>
      )}
    </div>
  )
}
