import { cn } from '@/lib/utils'
import type { Severity } from '@/types'

interface SeverityBadgeProps {
  severity: Severity
  className?: string
}

export function SeverityBadge({ severity, className }: SeverityBadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-medium',
        severity === 'high' && 'bg-red-50 text-red-600',
        severity === 'medium' && 'bg-amber-50 text-amber-600',
        severity === 'low' && 'bg-emerald-50 text-emerald-600',
        className
      )}
    >
      <span
        className={cn(
          'w-1.5 h-1.5 rounded-full',
          severity === 'high' && 'bg-red-500',
          severity === 'medium' && 'bg-amber-500',
          severity === 'low' && 'bg-emerald-500',
        )}
      />
      {severity.toUpperCase()}
    </span>
  )
}

interface BadgeProps {
  children: React.ReactNode
  variant?: 'default' | 'outline' | 'ghost'
  className?: string
}

export function Badge({ children, variant = 'default', className }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center px-2 py-0.5 rounded text-xs font-medium',
        variant === 'default' && 'bg-blue-50 text-blue-600',
        variant === 'outline' && 'border border-gray-200 text-gray-600',
        variant === 'ghost' && 'text-gray-500',
        className
      )}
    >
      {children}
    </span>
  )
}
