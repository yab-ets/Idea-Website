import { useState, useEffect, useCallback } from 'react'
import { MODELS } from './models'
import { AllProgress, WizardData } from './types'
import Sidebar from './components/Sidebar'
import WizardPanel from './components/WizardPanel'
import NextStepsPanel from './components/NextStepsPanel'
import ExportModal from './components/ExportModal'

const STORAGE_KEY = 'monetization-dojo-v1'
const STRICT_KEY = 'monetization-dojo-strict'

export function emptyWizard(): WizardData {
  return {
    conceptSummary: '',
    targetUser: '',
    corePain: '',
    monetizationLogic: '',
    buildComplexity: '',
    validationNotes: '',
  }
}

export function computeModelProgress(data?: WizardData): number {
  if (!data) return 0
  const fields = [
    data.conceptSummary.trim(),
    data.targetUser.trim(),
    data.corePain.trim(),
    data.monetizationLogic.trim(),
    data.buildComplexity,
    data.validationNotes.trim(),
  ]
  return Math.round((fields.filter((f) => f.length > 0).length / 6) * 100)
}

function computeOverallProgress(progress: AllProgress): number {
  const total = MODELS.reduce((sum, m) => sum + computeModelProgress(progress[m.id]), 0)
  return Math.round(total / MODELS.length)
}

function loadProgress(): AllProgress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? (JSON.parse(raw) as AllProgress) : {}
  } catch {
    return {}
  }
}

function loadStrict(): boolean {
  try {
    return localStorage.getItem(STRICT_KEY) === 'true'
  } catch {
    return false
  }
}

export default function App() {
  const [progress, setProgress] = useState<AllProgress>(loadProgress)
  const [strictMode, setStrictMode] = useState<boolean>(loadStrict)
  const [selectedId, setSelectedId] = useState<number>(1)
  const [showExport, setShowExport] = useState<boolean>(false)
  const [infoOpen, setInfoOpen] = useState<boolean>(false)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress))
    } catch {
      // storage full or unavailable
    }
  }, [progress])

  useEffect(() => {
    try {
      localStorage.setItem(STRICT_KEY, String(strictMode))
    } catch {
      // ignore
    }
  }, [strictMode])

  const selectModel = useCallback((id: number) => {
    setSelectedId(id)
    setInfoOpen(false)
  }, [])

  const updateField = useCallback((field: keyof WizardData, value: string) => {
    setProgress((prev) => ({
      ...prev,
      [selectedId]: {
        ...(prev[selectedId] ?? emptyWizard()),
        [field]: value,
      },
    }))
  }, [selectedId])

  const resetModel = useCallback(() => {
    setProgress((prev) => {
      const next = { ...prev }
      delete next[selectedId]
      return next
    })
  }, [selectedId])

  const selectedModel = MODELS.find((m) => m.id === selectedId)!
  const selectedData = progress[selectedId] ?? emptyWizard()
  const overallProgress = computeOverallProgress(progress)
  const modelProgress = computeModelProgress(selectedData)
  const completedCount = MODELS.filter((m) => computeModelProgress(progress[m.id]) === 100).length

  return (
    <div className="h-screen flex flex-col bg-slate-950 overflow-hidden">
      {/* ── Header ── */}
      <header className="shrink-0 border-b border-slate-800 bg-slate-950/95 backdrop-blur px-5 py-3 flex items-center gap-4">
        <div className="flex items-center gap-2 mr-auto">
          <span className="text-xl leading-none">🥋</span>
          <span className="text-lg font-bold text-white tracking-tight">Monetization Dojo</span>
          <span className="hidden sm:inline text-xs text-slate-500 ml-2">Founder Training Dashboard</span>
        </div>

        {/* Overall progress */}
        <div className="hidden sm:flex items-center gap-2">
          <span className="text-xs text-slate-400">{completedCount}/32 models</span>
          <div className="w-28 h-1.5 bg-slate-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-orange-500 rounded-full transition-all duration-500"
              style={{ width: `${overallProgress}%` }}
            />
          </div>
          <span className="text-xs font-semibold text-orange-400 w-8">{overallProgress}%</span>
        </div>

        {/* Strict Mode toggle */}
        <div className="flex items-center gap-2">
          <span className="text-xs text-slate-400 hidden sm:inline">Strict</span>
          <button
            onClick={() => setStrictMode((v) => !v)}
            className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent transition-colors focus:outline-none ${
              strictMode ? 'bg-orange-500' : 'bg-slate-700'
            }`}
            title={strictMode ? 'Strict Mode ON — fields enforced' : 'Strict Mode OFF'}
          >
            <span
              className={`pointer-events-none inline-block h-3.5 w-3.5 transform rounded-full bg-white shadow-lg transition-transform ${
                strictMode ? 'translate-x-4' : 'translate-x-0.5'
              }`}
            />
          </button>
          {strictMode && (
            <span className="text-xs bg-orange-900/50 text-orange-400 px-1.5 py-0.5 rounded border border-orange-800/60 font-medium">
              ON
            </span>
          )}
        </div>

        <button
          onClick={() => setShowExport(true)}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-sm font-medium text-slate-200 transition-colors"
        >
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
          </svg>
          Export
        </button>
      </header>

      {/* ── Body ── */}
      <div className="flex flex-1 min-h-0">
        {/* Sidebar */}
        <Sidebar
          models={MODELS}
          progress={progress}
          selectedId={selectedId}
          onSelect={selectModel}
          computeModelProgress={computeModelProgress}
        />

        {/* Main content */}
        <main className="flex-1 overflow-y-auto">
          <div className="max-w-5xl mx-auto px-5 py-6 flex flex-col gap-5">
            {/* Model header */}
            <div className="flex items-start gap-4">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1 flex-wrap">
                  <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold bg-orange-900/40 text-orange-400 border border-orange-800/50">
                    #{selectedModel.difficulty}
                  </span>
                  <h1 className="text-2xl font-bold text-white">{selectedModel.name}</h1>
                </div>
                <p className="text-slate-400 text-sm leading-relaxed">{selectedModel.description}</p>
              </div>

              <div className="shrink-0 flex flex-col items-end gap-1">
                <div className="text-2xl font-bold text-orange-400">{modelProgress}%</div>
                <div className="text-xs text-slate-500">model progress</div>
                {modelProgress > 0 && (
                  <button
                    onClick={resetModel}
                    className="text-xs text-slate-600 hover:text-red-400 transition-colors"
                  >
                    reset
                  </button>
                )}
              </div>
            </div>

            {/* Expandable model info */}
            <div className="rounded-xl border border-slate-800 bg-slate-900/50 overflow-hidden">
              <button
                onClick={() => setInfoOpen((v) => !v)}
                className="w-full flex items-center justify-between px-4 py-3 text-sm text-slate-300 hover:bg-slate-800/50 transition-colors"
              >
                <span className="font-medium">Model Details & Real-World Examples</span>
                <svg
                  className={`w-4 h-4 text-slate-500 transition-transform ${infoOpen ? 'rotate-180' : ''}`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {infoOpen && (
                <div className="px-4 pb-4 border-t border-slate-800 space-y-3 pt-3">
                  <div>
                    <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">How it works</div>
                    <p className="text-sm text-slate-300 leading-relaxed">{selectedModel.expandedExplanation}</p>
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Real-world examples</div>
                    <p className="text-sm text-slate-400 leading-relaxed">{selectedModel.realWorldExample}</p>
                  </div>
                </div>
              )}
            </div>

            {/* Two-column: Wizard + Next Steps */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
              <div className="lg:col-span-2">
                {/* key={selectedId} causes WizardPanel to remount (reset step) on model change */}
                <WizardPanel
                  key={selectedId}
                  data={selectedData}
                  strictMode={strictMode}
                  onFieldChange={updateField}
                />
              </div>
              <div>
                <NextStepsPanel data={selectedData} modelName={selectedModel.name} strictMode={strictMode} />
              </div>
            </div>
          </div>
        </main>
      </div>

      {showExport && (
        <ExportModal models={MODELS} progress={progress} onClose={() => setShowExport(false)} />
      )}
    </div>
  )
}
