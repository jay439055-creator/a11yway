import { AnalysisOverview } from './AnalysisOverview'
import { AIAssistantPanel } from './AIAssistantPanel'

export function RightPanel() {
  return (
    <aside
      className="bg-white border-l border-gray-100 flex flex-col overflow-hidden shrink-0"
      style={{ width: 'var(--panel-width-right)', boxShadow: '-1px 0 4px rgba(0,0,0,0.04)' }}
    >
      <div className="flex-1 overflow-y-auto">
        <AnalysisOverview />
      </div>
      <AIAssistantPanel />
    </aside>
  )
}
