import { Box, LayoutGrid, Cpu, Settings, RotateCcw } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useAppStore } from '@/store/useAppStore'

export function BottomBar() {
  const { viewMode, setViewMode } = useAppStore()

  return (
    <div
      className="flex items-center justify-between px-4 bg-white border-t border-gray-100 shrink-0"
      style={{ height: 44 }}
    >
      <div className="flex items-center gap-1">
        <button
          onClick={() => setViewMode('2d')}
          className={cn(
            'px-3 py-1 rounded text-xs font-medium transition-colors',
            viewMode === '2d'
              ? 'bg-blue-600 text-white'
              : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50'
          )}
        >
          2D
        </button>
        <button
          onClick={() => setViewMode('3d')}
          className={cn(
            'px-3 py-1 rounded text-xs font-medium transition-colors',
            viewMode === '3d'
              ? 'bg-blue-600 text-white'
              : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50'
          )}
        >
          3D
        </button>
        <div className="w-px h-4 bg-gray-100 mx-1" />
        <button className="flex items-center gap-1.5 px-3 py-1 rounded text-xs font-medium text-gray-500 hover:text-gray-900 hover:bg-gray-50 transition-colors">
          <Cpu size={12} />
          Modeling
        </button>
      </div>

      <div className="flex items-center gap-1">
        <button className="p-1.5 rounded text-gray-400 hover:text-gray-600 hover:bg-gray-50 transition-colors">
          <LayoutGrid size={14} />
        </button>
        <button className="p-1.5 rounded text-gray-400 hover:text-gray-600 hover:bg-gray-50 transition-colors">
          <Box size={14} />
        </button>
        <button className="p-1.5 rounded text-gray-400 hover:text-gray-600 hover:bg-gray-50 transition-colors">
          <RotateCcw size={14} />
        </button>
        <div className="w-px h-4 bg-gray-100 mx-1" />
        <button className="p-1.5 rounded text-gray-400 hover:text-gray-600 hover:bg-gray-50 transition-colors">
          <Settings size={14} />
        </button>
      </div>
    </div>
  )
}
