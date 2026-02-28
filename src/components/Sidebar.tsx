import { MonetizationModel, AllProgress, WizardData } from '../types'

interface SidebarProps {
  models: MonetizationModel[]
  progress: AllProgress
  selectedId: number
  onSelect: (id: number) => void
  computeModelProgress: (data?: WizardData) => number
}

export default function Sidebar({ models, progress, selectedId, onSelect, computeModelProgress }: SidebarProps) {
  const completedIds = new Set(
    models.filter((m) => computeModelProgress(progress[m.id]) === 100).map((m) => m.id),
  )

  return (
    <aside className="w-64 shrink-0 border-r border-slate-800 bg-slate-950 overflow-y-auto flex flex-col">
      <div className="px-3 py-3 border-b border-slate-800">
        <p className="text-xs text-slate-500 font-medium uppercase tracking-wider">
          32 Monetization Models
        </p>
        <p className="text-xs text-slate-600 mt-0.5">Ordered easiest → most complex</p>
      </div>

      <nav className="flex-1 py-1">
        {models.map((model) => {
          const pct = computeModelProgress(progress[model.id])
          const isSelected = model.id === selectedId
          const isDone = completedIds.has(model.id)
          const hasProgress = pct > 0 && pct < 100

          return (
            <button
              key={model.id}
              onClick={() => onSelect(model.id)}
              className={`w-full text-left px-3 py-2.5 flex items-start gap-2.5 transition-colors group ${
                isSelected
                  ? 'bg-orange-900/20 border-r-2 border-orange-500'
                  : 'hover:bg-slate-900 border-r-2 border-transparent'
              }`}
            >
              {/* Difficulty number / status icon */}
              <div
                className={`shrink-0 w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold mt-0.5 ${
                  isDone
                    ? 'bg-emerald-500 text-white'
                    : isSelected
                    ? 'bg-orange-500 text-white'
                    : hasProgress
                    ? 'bg-orange-900/60 text-orange-400'
                    : 'bg-slate-800 text-slate-500'
                }`}
              >
                {isDone ? (
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                ) : (
                  model.difficulty
                )}
              </div>

              <div className="flex-1 min-w-0">
                <div
                  className={`text-xs font-medium leading-snug truncate ${
                    isSelected ? 'text-orange-300' : isDone ? 'text-emerald-400' : 'text-slate-300 group-hover:text-slate-200'
                  }`}
                >
                  {model.name}
                </div>

                {/* Progress bar */}
                {pct > 0 && (
                  <div className="mt-1 h-1 bg-slate-800 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-300 ${
                        isDone ? 'bg-emerald-500' : 'bg-orange-500'
                      }`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                )}
              </div>

              {pct > 0 && (
                <span
                  className={`shrink-0 text-xs font-medium mt-0.5 ${
                    isDone ? 'text-emerald-400' : 'text-orange-400'
                  }`}
                >
                  {pct}%
                </span>
              )}
            </button>
          )
        })}
      </nav>
    </aside>
  )
}
