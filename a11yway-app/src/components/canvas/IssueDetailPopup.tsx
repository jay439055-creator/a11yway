import { X, ArrowRight, FileText, Route } from 'lucide-react'
import { useAppStore } from '@/store/useAppStore'
import { SeverityBadge } from '@/components/ui/Badge'
import { cn } from '@/lib/utils'

export function IssueDetailPopup() {
  const { project, selectedIssueId, selectIssue, sendAIMessage } = useAppStore()
  const issue = project.issues.find(i => i.id === selectedIssueId)
  if (!issue) return null

  return (
    <div
      className="bg-white rounded-xl border border-gray-100 p-4"
      style={{ boxShadow: '0 8px 32px rgba(0,0,0,0.12)' }}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-2">
            <SeverityBadge severity={issue.severity} />
            <span className="text-xs text-gray-400">{issue.location}</span>
            {issue.failureRate && (
              <span className={cn(
                'text-xs font-mono font-semibold',
                issue.severity === 'high' ? 'text-red-600' : 'text-amber-600'
              )}>
                {issue.failureRate}% failure rate
              </span>
            )}
          </div>
          <h3 className="font-semibold text-gray-900 text-sm mb-1">{issue.title}</h3>
          <p className="text-xs text-gray-500 mb-2 leading-relaxed">{issue.userImpact}</p>
          <div className="flex items-start gap-1.5">
            <ArrowRight size={12} className="text-blue-500 mt-0.5 shrink-0" />
            <p className="text-xs text-blue-700">{issue.recommendation}</p>
          </div>
        </div>
        <div className="flex flex-col gap-2 shrink-0">
          <button
            onClick={() => sendAIMessage(`${issue.title}에 대해 더 자세히 설명해줘`)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-blue-600 text-white text-xs font-medium hover:bg-blue-700 transition-colors"
          >
            <FileText size={12} />
            AI 분석
          </button>
          <button
            onClick={() => sendAIMessage(`${issue.location}에서 대체 경로를 찾아줘`)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-gray-200 text-gray-600 text-xs font-medium hover:bg-gray-50 transition-colors"
          >
            <Route size={12} />
            대체 경로
          </button>
        </div>
        <button
          onClick={() => selectIssue(null)}
          className="p-1 rounded hover:bg-gray-100 transition-colors text-gray-400"
        >
          <X size={14} />
        </button>
      </div>
    </div>
  )
}
