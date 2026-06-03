import { AlertCircle, AlertTriangle, CheckCircle, ChevronRight, Eye, EyeOff, Layers, Map, Users } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useAppStore } from '@/store/useAppStore'

export function LeftSidebar() {
  const {
    project,
    selectedIssueId,
    severityFilter,
    layerVisibility,
    selectIssue,
    setSeverityFilter,
    toggleLayer,
  } = useAppStore()

  const highCount = project.issues.filter(i => i.severity === 'high').length
  const mediumCount = project.issues.filter(i => i.severity === 'medium').length
  const lowCount = project.issues.filter(i => i.severity === 'low').length

  const scoreColor =
    project.accessibilityScore >= 80
      ? 'text-emerald-600'
      : project.accessibilityScore >= 60
      ? 'text-amber-600'
      : 'text-red-600'

  const scoreLabel =
    project.accessibilityScore >= 80 ? 'Good' : project.accessibilityScore >= 60 ? 'Moderate' : 'Poor'

  return (
    <aside
      className="bg-white border-r border-gray-100 flex flex-col overflow-y-auto shrink-0"
      style={{ width: 'var(--panel-width-left)', boxShadow: '1px 0 4px rgba(0,0,0,0.04)' }}
    >
      {/* Header */}
      <div className="px-4 py-4 border-b border-gray-50">
        <p className="text-xs font-medium text-gray-400 uppercase tracking-wider mb-1">Spatial Analysis</p>
        <h2 className="font-semibold text-gray-900 text-sm leading-snug">
          Accessibility<br />Analysis
        </h2>
        <p className="text-xs text-gray-400 mt-1">{project.name}</p>
      </div>

      {/* Accessibility Score */}
      <div className="px-4 py-4 border-b border-gray-50">
        <p className="text-xs font-medium text-gray-400 mb-3">Accessibility Score</p>
        <div className="flex items-center gap-3">
          <div className="relative w-14 h-14 shrink-0">
            <svg className="w-14 h-14 -rotate-90" viewBox="0 0 56 56">
              <circle cx="28" cy="28" r="22" fill="none" stroke="#F0F2F5" strokeWidth="5" />
              <circle
                cx="28" cy="28" r="22"
                fill="none"
                stroke={project.accessibilityScore >= 80 ? '#10B981' : project.accessibilityScore >= 60 ? '#F59E0B' : '#EF4444'}
                strokeWidth="5"
                strokeDasharray={`${(project.accessibilityScore / 100) * 138.2} 138.2`}
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className={cn('text-sm font-bold', scoreColor)}>{project.accessibilityScore}</span>
            </div>
          </div>
          <div>
            <p className={cn('text-sm font-semibold', scoreColor)}>{scoreLabel}</p>
            <p className="text-xs text-gray-400 leading-snug mt-0.5">
              Mostly accessible with 3 high-risk areas
            </p>
          </div>
        </div>
        <button className="mt-2 flex items-center gap-1 text-xs text-blue-600 hover:text-blue-700">
          View full report <ChevronRight size={12} />
        </button>
      </div>

      {/* Missions */}
      <div className="px-4 py-3 border-b border-gray-50">
        <div className="flex items-center gap-2 mb-2">
          <Map size={12} className="text-gray-400" />
          <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">Missions</p>
        </div>
        {project.missions.map(m => (
          <div key={m.id} className="flex items-center justify-between py-1.5 text-xs">
            <div className="flex items-center gap-1.5 min-w-0">
              <span className="w-1.5 h-1.5 rounded-full bg-gray-300 shrink-0" />
              <span className="text-gray-600 truncate">{m.title}</span>
            </div>
            <span className={cn(
              'font-mono font-medium shrink-0 ml-2',
              m.completionRate >= 70 ? 'text-emerald-600' : m.completionRate > 0 ? 'text-amber-600' : 'text-gray-300'
            )}>
              {m.completionRate > 0 ? `${m.completionRate}%` : '—'}
            </span>
          </div>
        ))}
      </div>

      {/* Participants */}
      <div className="px-4 py-3 border-b border-gray-50">
        <div className="flex items-center gap-2 mb-2">
          <Users size={12} className="text-gray-400" />
          <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">Participants</p>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {project.participants.slice(0, 4).map(p => (
            <div
              key={p.id}
              className="w-7 h-7 rounded-full bg-blue-50 text-blue-600 text-xs font-medium flex items-center justify-center"
            >
              {p.name}
            </div>
          ))}
          {project.participants.length > 4 && (
            <div className="w-7 h-7 rounded-full bg-gray-50 text-gray-400 text-xs flex items-center justify-center">
              +{project.participants.length - 4}
            </div>
          )}
        </div>
      </div>

      {/* Issues */}
      <div className="px-4 py-3 border-b border-gray-50">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <AlertCircle size={12} className="text-gray-400" />
            <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">Issues</p>
          </div>
          {severityFilter !== 'all' && (
            <button
              onClick={() => setSeverityFilter('all')}
              className="text-xs text-blue-600 hover:underline"
            >
              Clear
            </button>
          )}
        </div>

        {[
          { sev: 'high' as const, count: highCount, icon: AlertCircle, color: 'text-red-500' },
          { sev: 'medium' as const, count: mediumCount, icon: AlertTriangle, color: 'text-amber-500' },
          { sev: 'low' as const, count: lowCount, icon: CheckCircle, color: 'text-emerald-500' },
        ].map(({ sev, count, icon: Icon, color }) => (
          <button
            key={sev}
            onClick={() => setSeverityFilter(severityFilter === sev ? 'all' : sev)}
            className={cn(
              'w-full flex items-center justify-between py-1.5 text-xs rounded px-1 transition-colors',
              severityFilter === sev ? 'bg-gray-50' : 'hover:bg-gray-50'
            )}
          >
            <div className="flex items-center gap-1.5">
              <Icon size={12} className={color} />
              <span className="capitalize text-gray-600">{sev}</span>
            </div>
            <span className="font-mono font-medium text-gray-500">({count})</span>
          </button>
        ))}

        {/* Issue list */}
        <div className="mt-2 space-y-1">
          {project.issues
            .filter(i => severityFilter === 'all' || i.severity === severityFilter)
            .map(issue => (
              <button
                key={issue.id}
                onClick={() => selectIssue(selectedIssueId === issue.id ? null : issue.id)}
                className={cn(
                  'w-full text-left px-2 py-1.5 rounded text-xs transition-colors',
                  selectedIssueId === issue.id
                    ? 'bg-blue-50 text-blue-700'
                    : 'text-gray-600 hover:bg-gray-50'
                )}
              >
                <div className="flex items-center gap-1.5">
                  <span className={cn(
                    'w-1.5 h-1.5 rounded-full shrink-0',
                    issue.severity === 'high' ? 'bg-red-500' :
                    issue.severity === 'medium' ? 'bg-amber-500' : 'bg-emerald-500'
                  )} />
                  <span className="truncate">{issue.title}</span>
                </div>
              </button>
            ))
          }
        </div>
      </div>

      {/* Layers */}
      <div className="px-4 py-3">
        <div className="flex items-center gap-2 mb-2">
          <Layers size={12} className="text-gray-400" />
          <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">Layers</p>
        </div>
        {[
          { key: 'heatmap' as const, label: 'Heatmap' },
          { key: 'routes' as const, label: 'Routes' },
          { key: 'markers' as const, label: 'Markers' },
        ].map(({ key, label }) => (
          <button
            key={key}
            onClick={() => toggleLayer(key)}
            className="w-full flex items-center gap-2 py-1.5 text-xs text-gray-600 hover:text-gray-900 transition-colors"
          >
            {layerVisibility[key]
              ? <Eye size={12} className="text-blue-500" />
              : <EyeOff size={12} className="text-gray-300" />
            }
            {label}
          </button>
        ))}
      </div>
    </aside>
  )
}
