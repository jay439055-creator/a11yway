import { cn } from '@/lib/utils'
import { useAppStore } from '@/store/useAppStore'
import type { CanvasTab } from '@/types'

const tabs: { id: CanvasTab; label: string }[] = [
  { id: 'overview', label: 'Overview' },
  { id: 'heatmap', label: 'Heatmap' },
  { id: 'paths', label: 'Paths' },
  { id: 'participants', label: 'Participants' },
  { id: 'report', label: 'Report' },
]

export function CanvasTabs() {
  const { activeTab, setActiveTab } = useAppStore()

  return (
    <div className="flex items-center gap-1 px-4 py-2 bg-white border-b border-gray-100">
      {tabs.map(tab => (
        <button
          key={tab.id}
          onClick={() => setActiveTab(tab.id)}
          className={cn(
            'px-3 py-1.5 rounded-md text-xs font-medium transition-colors',
            activeTab === tab.id
              ? 'bg-blue-600 text-white'
              : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'
          )}
        >
          {tab.label}
        </button>
      ))}
    </div>
  )
}
