import type { ReactNode } from 'react'
import { cn } from '../../utils/cn'

export interface PageHeaderProps {
  title: string
  subtitle?: string
  children?: ReactNode
  className?: string
}

/**
 * Page-level heading with optional subtitle and right-side actions.
 */
export function PageHeader({
  title,
  subtitle,
  children,
  className,
}: PageHeaderProps) {
  return (
    <div
      className={cn(
        'flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between',
        className,
      )}
    >
      <div>
        <h2 className="text-2xl font-semibold text-text-primary dark:text-text-primary">
          {title}
        </h2>
        {subtitle && (
          <p className="mt-1 text-sm text-text-secondary dark:text-text-secondary">
            {subtitle}
          </p>
        )}
      </div>
      {children && <div className="flex shrink-0 items-center gap-2">{children}</div>}
    </div>
  )
}
