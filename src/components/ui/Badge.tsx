import type { ReactNode } from 'react'
import { cn } from '../../utils/cn'

export type BadgeVariant = 'success' | 'warning' | 'danger' | 'info' | 'neutral'
export type BadgeSize = 'sm' | 'md'

export interface BadgeProps {
  variant?: BadgeVariant
  size?: BadgeSize
  children: ReactNode
  className?: string
}

const variantStyles: Record<BadgeVariant, string> = {
  success:
    'bg-success/10 text-success dark:bg-success/20 dark:text-success',
  warning:
    'bg-warning/10 text-warning dark:bg-warning/20 dark:text-warning',
  danger:
    'bg-danger/10 text-danger dark:bg-danger/20 dark:text-danger',
  info:
    'bg-accent/10 text-accent dark:bg-accent/20 dark:text-accent',
  neutral:
    'bg-bg-tertiary text-text-secondary dark:bg-bg-tertiary dark:text-text-secondary',
}

const sizeStyles: Record<BadgeSize, string> = {
  sm: 'px-2 py-0.5 text-xs',
  md: 'px-2.5 py-1 text-sm',
}

/**
 * Pill-shaped status label with semantic color variants.
 * Used for tags, statuses, and inline labels in light and dark mode.
 */
export function Badge({
  variant = 'neutral',
  size = 'sm',
  children,
  className,
}: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full font-medium',
        variantStyles[variant],
        sizeStyles[size],
        className,
      )}
    >
      {children}
    </span>
  )
}
