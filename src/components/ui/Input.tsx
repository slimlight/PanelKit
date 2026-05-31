import type { ChangeEvent, InputHTMLAttributes, ReactNode } from 'react'
import { cn } from '../../utils/cn'

export interface InputProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'onChange' | 'value'> {
  label?: string
  placeholder?: string
  error?: string
  helperText?: string
  leftIcon?: ReactNode
  rightIcon?: ReactNode
  disabled?: boolean
  type?: InputHTMLAttributes<HTMLInputElement>['type']
  value?: string
  onChange?: (event: ChangeEvent<HTMLInputElement>) => void
  className?: string
}

/**
 * Labeled text input with optional icons, helper text, and error state.
 * Shows a red border and error message when the error prop is set.
 */
export function Input({
  label,
  placeholder,
  error,
  helperText,
  leftIcon,
  rightIcon,
  disabled = false,
  type = 'text',
  value,
  onChange,
  className,
  id,
  ...rest
}: InputProps) {
  const inputId = id ?? (label ? label.toLowerCase().replace(/\s+/g, '-') : undefined)
  const hasError = Boolean(error)

  return (
    <div className={cn('flex w-full flex-col gap-1.5', className)}>
      {label && (
        <label
          htmlFor={inputId}
          className="text-sm font-medium text-text-primary dark:text-text-primary"
        >
          {label}
        </label>
      )}

      <div
        className={cn(
          'flex items-center gap-2 rounded-lg border bg-bg-primary px-3 transition-colors',
          'dark:bg-bg-primary',
          hasError
            ? 'border-danger focus-within:ring-danger/30 dark:border-danger'
            : 'border-border focus-within:border-accent focus-within:ring-2 focus-within:ring-accent/20 dark:border-border dark:focus-within:border-accent',
          disabled && 'cursor-not-allowed opacity-50',
        )}
      >
        {leftIcon && (
          <span className="shrink-0 text-text-secondary dark:text-text-secondary">
            {leftIcon}
          </span>
        )}

        <input
          id={inputId}
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          disabled={disabled}
          aria-invalid={hasError}
          aria-describedby={
            hasError
              ? `${inputId}-error`
              : helperText
                ? `${inputId}-helper`
                : undefined
          }
          className={cn(
            'h-10 w-full bg-transparent text-sm text-text-primary outline-none',
            'placeholder:text-text-secondary dark:text-text-primary dark:placeholder:text-text-secondary',
            'disabled:cursor-not-allowed',
          )}
          {...rest}
        />

        {rightIcon && (
          <span className="shrink-0 text-text-secondary dark:text-text-secondary">
            {rightIcon}
          </span>
        )}
      </div>

      {hasError ? (
        <p
          id={`${inputId}-error`}
          className="text-xs text-danger dark:text-danger"
          role="alert"
        >
          {error}
        </p>
      ) : helperText ? (
        <p
          id={`${inputId}-helper`}
          className="text-xs text-text-secondary dark:text-text-secondary"
        >
          {helperText}
        </p>
      ) : null}
    </div>
  )
}
