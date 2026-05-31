import type { ReactNode } from 'react'
import { cn } from '../../utils/cn'
import { Card } from '../ui/Card'

export type StatChangeType = 'positive' | 'negative' | 'neutral'

export interface StatCardProps {
  title: string
  value: string
  change?: string
  changeType?: StatChangeType
  icon?: ReactNode
  isLoading?: boolean
  className?: string
}

const changeTypeStyles: Record<StatChangeType, string> = {
  positive: 'text-success dark:text-success',
  negative: 'text-danger dark:text-danger',
  neutral: 'text-text-secondary dark:text-text-secondary',
}

/**
 * Metric summary card with optional trend indicator and icon.
 * Used for dashboard and analytics overview stats.
 */
export function StatCard({
  title,
  value,
  change,
  changeType = 'neutral',
  icon,
  isLoading = false,
  className,
}: StatCardProps) {
  if (isLoading) {
    return (
      <Card className={className}>
        <div className="animate-pulse space-y-3">
          <div className="h-4 w-24 rounded bg-gray-200 dark:bg-gray-700" />
          <div className="h-8 w-32 rounded bg-gray-200 dark:bg-gray-700" />
          <div className="h-3 w-20 rounded bg-gray-200 dark:bg-gray-700" />
        </div>
      </Card>
    )
  }

  return (
    <Card className={className}>
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0 flex-1">
          <p className="text-sm font-medium text-text-secondary dark:text-text-secondary">
            {title}
          </p>
          <p className="mt-2 text-2xl font-semibold text-text-primary dark:text-text-primary">
            {value}
          </p>
          {change && (
            <p className={cn('mt-1 text-xs font-medium', changeTypeStyles[changeType])}>
              {change}
            </p>
          )}
        </div>
        {icon && (
          <div
            className={cn(
              'flex size-10 shrink-0 items-center justify-center rounded-lg',
              'bg-accent/10 text-accent dark:bg-accent/20 dark:text-accent',
            )}
          >
            {icon}
          </div>
        )}
      </div>
    </Card>
  )
}
