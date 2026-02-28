import { useState, useCallback } from 'react'
import { MonetizationModel, AllProgress, WizardData } from '../types'
import { emptyWizard, computeModelProgress } from '../App'

interface ExportModalProps {
  models: MonetizationModel[]
  progress: AllProgress
  onClose: () => void
}

function buildMarkdown(models: MonetizationModel[], progress: AllProgress): string {
  const lines: string[] = [
    '# Monetization Dojo — Export',
    '',
    `> Generated: ${new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}`,
    '',
  ]

  const completed = models.filter((m) => computeModelProgress(progress[m.id]) === 100)
  const partial = models.filter((m) => {
    const pct = computeModelProgress(progress[m.id])
    return pct > 0 && pct < 100
  })

  lines.push(`**${completed.length} models complete** | **${partial.length} in progress** | **${models.length - completed.length - partial.length} not started**`)
  lines.push('')
  lines.push('---')
  lines.push('')

  for (const model of models) {
    const data: WizardData = progress[model.id] ?? emptyWizard()
    const pct = computeModelProgress(data)
    if (pct === 0) continue

    lines.push(`## #${model.difficulty} ${model.name} (${pct}%)`)
    lines.push('')
    lines.push(`> ${model.description}`)
    lines.push('')

    if (data.conceptSummary.trim()) {
      lines.push(`### 💡 Concept Summary`)
      lines.push(data.conceptSummary.trim())
      lines.push('')
    }
    if (data.targetUser.trim()) {
      lines.push(`### 🎯 Target User`)
      lines.push(data.targetUser.trim())
      lines.push('')
    }
    if (data.corePain.trim()) {
      lines.push(`### 🔥 Core Pain`)
      lines.push(data.corePain.trim())
      lines.push('')
    }
    if (data.monetizationLogic.trim()) {
      lines.push(`### 💰 Monetization Logic`)
      lines.push(data.monetizationLogic.trim())
      lines.push('')
    }
    if (data.buildComplexity) {
      lines.push(`### ⚙️ Build Complexity`)
      lines.push(`**${data.buildComplexity}**`)
      lines.push('')
    }
    if (data.validationNotes.trim()) {
      lines.push(`### ✅ Validation Notes`)
      lines.push(data.validationNotes.trim())
      lines.push('')
    }

    lines.push('---')
    lines.push('')
  }

  return lines.join('\n')
}

function buildJSON(models: MonetizationModel[], progress: AllProgress): string {
  const out = models
    .filter((m) => computeModelProgress(progress[m.id]) > 0)
    .map((m) => {
      const data: WizardData = progress[m.id] ?? emptyWizard()
      return {
        id: m.id,
        name: m.name,
        difficulty: m.difficulty,
        progress: computeModelProgress(data),
        conceptSummary: data.conceptSummary,
        targetUser: data.targetUser,
        corePain: data.corePain,
        monetizationLogic: data.monetizationLogic,
        buildComplexity: data.buildComplexity,
        validationNotes: data.validationNotes,
      }
    })
  return JSON.stringify(out, null, 2)
}

type Tab = 'markdown' | 'json'

export default function ExportModal({ models, progress, onClose }: ExportModalProps) {
  const [tab, setTab] = useState<Tab>('markdown')
  const [copied, setCopied] = useState(false)

  const markdownContent = buildMarkdown(models, progress)
  const jsonContent = buildJSON(models, progress)
  const content = tab === 'markdown' ? markdownContent : jsonContent

  const completedCount = models.filter((m) => computeModelProgress(progress[m.id]) === 100).length
  const startedCount = models.filter((m) => computeModelProgress(progress[m.id]) > 0).length

  const handleCopy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(content)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // fallback: select all in textarea
    }
  }, [content])

  const handleDownload = useCallback(() => {
    const ext = tab === 'markdown' ? 'md' : 'json'
    const mime = tab === 'markdown' ? 'text/markdown' : 'application/json'
    const blob = new Blob([content], { type: mime })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `monetization-dojo-export.${ext}`
    a.click()
    URL.revokeObjectURL(url)
  }, [content, tab])

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div className="bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-3xl max-h-[90vh] flex flex-col shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800">
          <div>
            <h2 className="text-lg font-bold text-white">Export</h2>
            <p className="text-xs text-slate-400 mt-0.5">
              {startedCount} models with progress ({completedCount} complete)
            </p>
          </div>
          <button
            onClick={onClose}
            className="text-slate-500 hover:text-slate-300 transition-colors p-1 rounded"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 px-6 pt-4 pb-0">
          {(['markdown', 'json'] as Tab[]).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`px-4 py-1.5 rounded-t-lg text-sm font-medium border-b-2 transition-colors ${
                tab === t
                  ? 'bg-slate-800 border-orange-500 text-white'
                  : 'bg-transparent border-transparent text-slate-500 hover:text-slate-300'
              }`}
            >
              {t === 'markdown' ? '📝 Markdown' : '{ } JSON'}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="flex-1 min-h-0 mx-6 mb-0">
          {startedCount === 0 ? (
            <div className="flex flex-col items-center justify-center h-48 text-center gap-2">
              <span className="text-3xl">🤷</span>
              <p className="text-slate-400 text-sm">No models started yet.</p>
              <p className="text-slate-500 text-xs">Fill in at least one model's fields to export.</p>
            </div>
          ) : (
            <textarea
              readOnly
              value={content}
              className="w-full h-72 bg-slate-950 border border-slate-700 rounded-lg px-4 py-3 text-xs text-slate-300 font-mono resize-none focus:outline-none leading-relaxed"
            />
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between gap-3 px-6 py-4 border-t border-slate-800 mt-4">
          <p className="text-xs text-slate-500">
            {tab === 'markdown'
              ? 'Paste into Notion, Obsidian, or any markdown editor.'
              : 'Paste directly into an AI tool or your project codebase.'}
          </p>
          <div className="flex gap-2">
            <button
              onClick={handleCopy}
              disabled={startedCount === 0}
              className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-sm font-medium text-slate-200 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
            >
              {copied ? (
                <>
                  <svg className="w-4 h-4 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                  </svg>
                  Copied!
                </>
              ) : (
                <>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                  </svg>
                  Copy
                </>
              )}
            </button>
            <button
              onClick={handleDownload}
              disabled={startedCount === 0}
              className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-orange-600 hover:bg-orange-500 text-sm font-semibold text-white transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
              Download .{tab === 'markdown' ? 'md' : 'json'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
