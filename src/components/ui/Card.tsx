import type { ReactNode } from 'react'
import { cn } from '../../utils/cn'

export type CardPadding = 'none' | 'sm' | 'md' | 'lg'

export interface CardProps {
  children: ReactNode
  padding?: CardPadding
  className?: string
}

const paddingStyles: Record<CardPadding, string> = {
  none: 'p-0',
  sm: 'p-4',
  md: 'p-6',
  lg: 'p-8',
}

/**
 * Container surface with subtle border and secondary background.
 * Supports configurable padding and works in light and dark mode.
 */
export function Card({
  children,
  padding = 'md',
  className,
}: CardProps) {
  return (
    <div
      className={cn(
        'rounded-xl border border-border bg-bg-secondary',
        'dark:border-border dark:bg-bg-secondary',
        paddingStyles[padding],
        className,
      )}
    >
      {children}
    </div>
  )
}
