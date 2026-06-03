import { Link } from 'react-router-dom'
import { Zap, Plus, TrendingUp, AlertCircle, FileText, ArrowRight, Calendar } from 'lucide-react'
import { mockProject } from '@/data/mockData'
import { cn } from '@/lib/utils'

const projects = [
  { ...mockProject, updatedAt: '2026-06-02', status: 'active' },
  {
    id: 'proj-002', name: 'City Hall Lobby', spaceType: 'Public Building',
    accessibilityScore: 58, issues: Array(5).fill(null), routes: [], missions: [], participants: [],
    updatedAt: '2026-05-28', status: 'review',
  },
  {
    id: 'proj-003', name: 'Central Station Platform', spaceType: 'Transit',
    accessibilityScore: 84, issues: Array(3).fill(null), routes: [], missions: [], participants: [],
    updatedAt: '2026-05-20', status: 'completed',
  },
]

export function DashboardPage() {
  return (
    <div className="min-h-screen bg-[#F7F8FA]">
      {/* Header */}
      <header className="bg-white border-b border-gray-100 px-8 py-4 flex items-center justify-between" style={{ boxShadow: '0 1px 4px rgba(0,0,0,0.06)' }}>
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center">
            <Zap size={16} className="text-white" />
          </div>
          <div>
            <span className="font-bold text-gray-900">a11yway</span>
            <span className="text-gray-300 mx-2">·</span>
            <span className="text-sm text-gray-500">Accessibility Design Platform</span>
          </div>
        </div>
        <Link
          to="/project/proj-001/analysis"
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors"
        >
          <Plus size={14} />
          New Project
        </Link>
      </header>

      <main className="px-8 py-8 max-w-6xl mx-auto">
        {/* Stats */}
        <div className="grid grid-cols-4 gap-4 mb-8">
          {[
            { label: 'Active Projects', value: '3', icon: FileText, color: 'text-blue-600', bg: 'bg-blue-50' },
            { label: 'Issues Found', value: '15', icon: AlertCircle, color: 'text-red-500', bg: 'bg-red-50' },
            { label: 'Avg. Score', value: '71', icon: TrendingUp, color: 'text-emerald-600', bg: 'bg-emerald-50' },
            { label: 'Reports Generated', value: '8', icon: FileText, color: 'text-purple-600', bg: 'bg-purple-50' },
          ].map(stat => (
            <div key={stat.label} className="bg-white rounded-xl p-4 border border-gray-100" style={{ boxShadow: '0 1px 4px rgba(0,0,0,0.06)' }}>
              <div className={cn('w-8 h-8 rounded-lg flex items-center justify-center mb-3', stat.bg)}>
                <stat.icon size={16} className={stat.color} />
              </div>
              <p className="text-2xl font-bold text-gray-900 font-mono">{stat.value}</p>
              <p className="text-xs text-gray-500 mt-1">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Projects */}
        <div className="bg-white rounded-xl border border-gray-100 overflow-hidden" style={{ boxShadow: '0 1px 4px rgba(0,0,0,0.06)' }}>
          <div className="px-6 py-4 border-b border-gray-50 flex items-center justify-between">
            <h2 className="font-semibold text-gray-900">Projects</h2>
            <span className="text-xs text-gray-400">{projects.length} projects</span>
          </div>

          <div className="divide-y divide-gray-50">
            {projects.map(project => {
              const scoreColor = project.accessibilityScore >= 80 ? 'text-emerald-600' :
                project.accessibilityScore >= 60 ? 'text-amber-600' : 'text-red-600'
              const statusColor = project.status === 'active' ? 'bg-blue-50 text-blue-600' :
                project.status === 'completed' ? 'bg-emerald-50 text-emerald-600' : 'bg-amber-50 text-amber-600'

              return (
                <Link
                  key={project.id}
                  to={`/project/${project.id}/analysis`}
                  className="flex items-center px-6 py-4 hover:bg-gray-50 transition-colors group"
                >
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-medium text-gray-900 text-sm">{project.name}</h3>
                      <span className={cn('px-2 py-0.5 rounded text-xs font-medium capitalize', statusColor)}>
                        {project.status}
                      </span>
                    </div>
                    <div className="flex items-center gap-3 text-xs text-gray-400">
                      <span>{project.spaceType}</span>
                      <span>·</span>
                      <div className="flex items-center gap-1">
                        <Calendar size={10} />
                        {project.updatedAt}
                      </div>
                      <span>·</span>
                      <span>{project.issues.length} issues</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-6 shrink-0">
                    <div className="text-right">
                      <p className={cn('font-mono font-bold text-lg', scoreColor)}>{project.accessibilityScore}</p>
                      <p className="text-xs text-gray-400">score</p>
                    </div>
                    <ArrowRight size={16} className="text-gray-300 group-hover:text-blue-500 transition-colors" />
                  </div>
                </Link>
              )
            })}
          </div>
        </div>

        {/* CTA Banner */}
        <div className="mt-6 bg-blue-600 rounded-xl p-6 text-white flex items-center justify-between">
          <div>
            <h3 className="font-semibold text-lg mb-1">Analyze a new space</h3>
            <p className="text-blue-200 text-sm">Upload floor plans, 3D models, or spatial data to start an accessibility analysis.</p>
          </div>
          <Link
            to="/project/proj-001/analysis"
            className="flex items-center gap-2 px-5 py-2.5 bg-white text-blue-600 rounded-lg font-medium text-sm hover:bg-blue-50 transition-colors shrink-0"
          >
            Get Started <ArrowRight size={14} />
          </Link>
        </div>
      </main>
    </div>
  )
}
