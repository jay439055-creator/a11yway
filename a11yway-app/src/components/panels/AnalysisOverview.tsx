import { ExternalLink, TrendingDown, Users, Clock, AlertTriangle } from 'lucide-react'
import { useAppStore } from '@/store/useAppStore'
import { cn } from '@/lib/utils'

function MiniBarChart({ values }: { values: number[] }) {
  const max = Math.max(...values)
  return (
    <div className="flex items-end gap-0.5 h-8">
      {values.map((v, i) => (
        <div
          key={i}
          className="flex-1 bg-blue-100 rounded-sm"
          style={{ height: `${(v / max) * 100}%` }}
        />
      ))}
    </div>
  )
}

function DistributionBar({ value, max = 10, color = 'bg-blue-500' }: { value: number; max?: number; color?: string }) {
  return (
    <div className="flex items-center gap-2">
      <div className="flex-1 h-1.5 bg-gray-100 rounded-full overflow-hidden">
        <div className={cn('h-full rounded-full transition-all', color)} style={{ width: `${(value / max) * 100}%` }} />
      </div>
      <span className="font-mono text-xs text-gray-500 w-8 text-right">{value}</span>
    </div>
  )
}

export function AnalysisOverview() {
  const { project } = useAppStore()

  const completedMissions = project.missions.filter(m => m.completionRate > 0)
  const avgTime = completedMissions.length
    ? Math.round(completedMissions.reduce((acc, m) => acc + m.avgCompletionTime, 0) / completedMissions.length)
    : 0

  const minutes = Math.floor(avgTime / 60)
  const seconds = avgTime % 60

  const highIssues = project.issues.filter(i => i.severity === 'high')
  const topIssue = highIssues.sort((a, b) => (b.failureRate ?? 0) - (a.failureRate ?? 0))[0]

  return (
    <div className="p-4 space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h3 className="font-semibold text-gray-900 text-sm">Overview</h3>
        <button className="text-gray-400 hover:text-gray-600 transition-colors">
          <ExternalLink size={14} />
        </button>
      </div>

      {/* Mission completion */}
      <div className="space-y-2">
        {project.missions.map(m => (
          <div key={m.id} className="flex items-center justify-between text-xs">
            <span className="text-gray-600 truncate flex-1 mr-2">{m.title}</span>
            <span className={cn(
              'font-mono font-semibold shrink-0',
              m.completionRate >= 70 ? 'text-emerald-600' :
              m.completionRate > 0 ? 'text-amber-600' : 'text-gray-300'
            )}>
              {m.completionRate > 0 ? `${m.completionRate}%` : '—'}
            </span>
          </div>
        ))}
      </div>

      <div className="h-px bg-gray-50" />

      {/* Avg Completion Time */}
      <div>
        <div className="flex items-center gap-2 mb-2">
          <Clock size={12} className="text-gray-400" />
          <span className="text-xs font-medium text-gray-500">Avg. Completion Time</span>
        </div>
        <p className="font-mono text-xl font-semibold text-gray-900">
          {minutes}m {seconds.toString().padStart(2, '0')}s
        </p>
        <MiniBarChart values={[8, 14, 22, 18, 25, 17, 12, 20, 16]} />
      </div>

      <div className="h-px bg-gray-50" />

      {/* Barrier Indicators */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <AlertTriangle size={12} className="text-gray-400" />
            <span className="text-xs font-medium text-gray-500">Barrier Indicators</span>
          </div>
          <button className="text-xs text-blue-600 hover:text-blue-700">DRC Suggestions</button>
        </div>

        <div className="grid grid-cols-2 gap-3 mb-3">
          <div className="bg-gray-50 rounded-lg p-3">
            <div className="flex items-center gap-1.5 mb-1">
              <TrendingDown size={11} className="text-red-500" />
              <span className="text-xs text-gray-500">Drop-off Rate</span>
            </div>
            <p className="font-mono text-lg font-bold text-gray-900">72%</p>
          </div>
          <div className="bg-gray-50 rounded-lg p-3">
            <div className="flex items-center gap-1.5 mb-1">
              <AlertTriangle size={11} className="text-amber-500" />
              <span className="text-xs text-gray-500">Issues</span>
            </div>
            <p className="font-mono text-lg font-bold text-gray-900">
              {project.issues.filter(i => i.severity === 'high').length}
              <span className="text-sm text-gray-400">/{project.issues.length}</span>
            </p>
          </div>
        </div>

        <div className="space-y-1.5">
          <div className="text-xs text-gray-400 mb-1">Items Used</div>
          <DistributionBar value={8.9} max={10} color="bg-blue-500" />
        </div>
      </div>

      <div className="h-px bg-gray-50" />

      {/* AI Recommendation */}
      {topIssue && (
        <div>
          <div className="flex items-center gap-2 mb-2">
            <div className="w-4 h-4 rounded bg-blue-600 flex items-center justify-center shrink-0">
              <span className="text-white text-[9px] font-bold">AI</span>
            </div>
            <span className="text-xs font-medium text-gray-500">AI Recommendation</span>
          </div>
          <div className="bg-blue-50 rounded-lg p-3">
            <p className="text-xs text-blue-800 font-medium mb-1">{topIssue.recommendation}</p>
            <div className="flex items-center gap-2 text-xs text-blue-600 mt-2">
              <span>Failure Rate</span>
              <span className="font-mono font-semibold">{topIssue.failureRate}%</span>
              <span>→</span>
              <span className="font-mono font-semibold text-emerald-600">
                {Math.round((topIssue.failureRate ?? 0) * 0.47)}%
              </span>
            </div>
            {/* Distribution preview */}
            <div className="mt-2 flex items-end gap-0.5 h-6">
              {[40, 60, 80, 68, 55, 42, 35, 30, 28, 32].map((v, i) => (
                <div
                  key={i}
                  className={cn('flex-1 rounded-sm', i < 6 ? 'bg-red-200' : 'bg-emerald-200')}
                  style={{ height: `${v}%` }}
                />
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Participants summary */}
      <div>
        <div className="flex items-center gap-2 mb-2">
          <Users size={12} className="text-gray-400" />
          <span className="text-xs font-medium text-gray-500">Participants</span>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {[
            { label: 'Completed', value: project.routes.filter(r => r.status === 'completed').length, color: 'text-emerald-600' },
            { label: 'Partial', value: project.routes.filter(r => r.status === 'partial').length, color: 'text-amber-600' },
            { label: 'Failed', value: project.routes.filter(r => r.status === 'failed').length, color: 'text-red-600' },
          ].map(item => (
            <div key={item.label} className="bg-gray-50 rounded-lg p-2 text-center">
              <p className={cn('font-mono text-base font-bold', item.color)}>{item.value}</p>
              <p className="text-[11px] text-gray-400 mt-0.5">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
