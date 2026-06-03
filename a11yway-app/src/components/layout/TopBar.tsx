import { ChevronDown, Bell, User, Zap } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import { cn } from '@/lib/utils'

const navItems = [
  { label: 'AI Pre-check', path: '/project/proj-001/precheck' },
  { label: 'Model Editor', path: '/project/proj-001/modeling' },
  { label: 'Create Test', path: '/project/proj-001/create-test' },
  { label: 'Analysis', path: '/project/proj-001/analysis' },
]

export function TopBar() {
  const location = useLocation()

  return (
    <header
      className="flex items-center px-4 gap-6 bg-white border-b border-gray-100 shrink-0 z-50"
      style={{ height: 'var(--topbar-height)', boxShadow: '0 1px 4px rgba(0,0,0,0.06)' }}
    >
      {/* Logo */}
      <Link to="/" className="flex items-center gap-2 shrink-0">
        <div className="w-7 h-7 rounded-lg bg-blue-600 flex items-center justify-center">
          <Zap size={14} className="text-white" />
        </div>
        <span className="font-semibold text-gray-900 text-sm tracking-tight">a11yway</span>
      </Link>

      <div className="w-px h-5 bg-gray-100" />

      {/* Project selector */}
      <button className="flex items-center gap-1.5 text-sm text-gray-700 hover:text-gray-900 transition-colors">
        <span className="font-medium">CinOne Multiplex</span>
        <ChevronDown size={14} className="text-gray-400" />
      </button>

      {/* Nav tabs */}
      <nav className="flex items-center gap-1 flex-1">
        {navItems.map(item => {
          const active = location.pathname === item.path
          return (
            <Link
              key={item.path}
              to={item.path}
              className={cn(
                'px-3 py-1.5 rounded-md text-sm font-medium transition-colors',
                active
                  ? 'bg-blue-50 text-blue-600'
                  : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50'
              )}
            >
              {item.label}
            </Link>
          )
        })}
      </nav>

      {/* Right side */}
      <div className="flex items-center gap-2 shrink-0">
        <button className="relative p-1.5 rounded-md text-gray-400 hover:text-gray-600 hover:bg-gray-50 transition-colors">
          <Bell size={16} />
          <span className="absolute top-1 right-1 w-1.5 h-1.5 bg-red-500 rounded-full" />
        </button>
        <button className="flex items-center gap-2 p-1.5 rounded-md hover:bg-gray-50 transition-colors">
          <div className="w-6 h-6 rounded-full bg-blue-600 flex items-center justify-center">
            <User size={12} className="text-white" />
          </div>
          <span className="text-sm text-gray-700 font-medium">Designer</span>
        </button>
      </div>
    </header>
  )
}
