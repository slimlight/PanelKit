import { Loader2 } from 'lucide-react'
import type { MouseEvent, ReactNode } from 'react'
import { cn } from '../../utils/cn'

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger'
export type ButtonSize = 'sm' | 'md' | 'lg'

export interface ButtonProps {
  variant?: ButtonVariant
  size?: ButtonSize
  isLoading?: boolean
  disabled?: boolean
  leftIcon?: ReactNode
  rightIcon?: ReactNode
  onClick?: (event: MouseEvent<HTMLButtonElement>) => void
  children: ReactNode
  className?: string
  type?: 'button' | 'submit' | 'reset'
}

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    'bg-accent text-white hover:bg-accent-hover focus-visible:ring-accent/50 dark:bg-accent dark:hover:bg-accent-hover',
  secondary:
    'border border-border bg-bg-secondary text-text-primary hover:bg-bg-tertiary focus-visible:ring-accent/50 dark:border-border dark:bg-bg-secondary dark:hover:bg-bg-tertiary',
  ghost:
    'bg-transparent text-text-primary hover:bg-bg-tertiary focus-visible:ring-accent/50 dark:text-text-primary dark:hover:bg-bg-tertiary',
  danger:
    'bg-danger text-white hover:bg-danger/90 focus-visible:ring-danger/50 dark:bg-danger dark:hover:bg-danger/90',
}

const sizeStyles: Record<ButtonSize, string> = {
  sm: 'h-8 gap-1.5 px-3 text-xs',
  md: 'h-10 gap-2 px-4 text-sm',
  lg: 'h-12 gap-2.5 px-6 text-base',
}

const iconSizeStyles: Record<ButtonSize, string> = {
  sm: 'size-3.5',
  md: 'size-4',
  lg: 'size-5',
}

/**
 * Primary action button with variant, size, and loading states.
 * Supports optional left/right icons and works in light and dark mode.
 */
export function Button({
  variant = 'primary',
  size = 'md',
  isLoading = false,
  disabled = false,
  leftIcon,
  rightIcon,
  onClick,
  children,
  className,
  type = 'button',
}: ButtonProps) {
  const isDisabled = disabled || isLoading

  return (
    <button
      type={type}
      disabled={isDisabled}
      onClick={onClick}
      className={cn(
        'inline-flex items-center justify-center rounded-lg font-medium transition-colors',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2',
        'focus-visible:ring-offset-bg-primary dark:focus-visible:ring-offset-bg-primary',
        'disabled:pointer-events-none disabled:opacity-50',
        variantStyles[variant],
        sizeStyles[size],
        className,
      )}
    >
      {isLoading ? (
        <Loader2
          className={cn('animate-spin', iconSizeStyles[size])}
          aria-hidden="true"
        />
      ) : (
        leftIcon
      )}
      {children}
      {!isLoading && rightIcon}
    </button>
  )
}
