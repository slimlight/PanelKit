import { cn } from '../../utils/cn'

export type ToggleSize = 'sm' | 'md'

export interface ToggleProps {
  checked: boolean
  onChange: (checked: boolean) => void
  disabled?: boolean
  size?: ToggleSize
  className?: string
  id?: string
  'aria-label'?: string
}

const trackSizeStyles: Record<ToggleSize, string> = {
  sm: 'h-5 w-9',
  md: 'h-6 w-11',
}

const thumbPositionStyles: Record<ToggleSize, { off: string; on: string }> = {
  sm: { off: 'translate-x-0.5', on: 'translate-x-[1.125rem]' },
  md: { off: 'translate-x-1', on: 'translate-x-6' },
}

const thumbSizeStyles: Record<ToggleSize, string> = {
  sm: 'size-3.5',
  md: 'size-4',
}

/**
 * Animated sliding pill toggle switch.
 * Supports sm/md sizes and works in light and dark mode.
 */
export function Toggle({
  checked,
  onChange,
  disabled = false,
  size = 'md',
  className,
  id,
  'aria-label': ariaLabel,
}: ToggleProps) {
  const thumbPosition = checked
    ? thumbPositionStyles[size].on
    : thumbPositionStyles[size].off

  return (
    <label
      className={cn(
        'relative inline-flex shrink-0 cursor-pointer items-center',
        disabled && 'cursor-not-allowed opacity-50',
        className,
      )}
    >
      <input
        id={id}
        type="checkbox"
        role="switch"
        checked={checked}
        disabled={disabled}
        aria-label={ariaLabel}
        onChange={(event) => onChange(event.target.checked)}
        className="peer sr-only"
      />
      <span
        className={cn(
          'rounded-full transition-colors duration-200 ease-in-out',
          checked ? 'bg-accent' : 'bg-bg-tertiary dark:bg-bg-tertiary',
          trackSizeStyles[size],
        )}
      />
      <span
        className={cn(
          'pointer-events-none absolute top-1/2 -translate-y-1/2 rounded-full bg-white shadow-sm',
          'transition-transform duration-200 ease-in-out',
          thumbSizeStyles[size],
          thumbPosition,
        )}
      />
    </label>
  )
}
