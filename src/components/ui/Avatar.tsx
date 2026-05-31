import { useMemo, useState } from 'react'
import { cn } from '../../utils/cn'

export type AvatarSize = 'sm' | 'md' | 'lg' | 'xl'
export type AvatarStatus = 'online' | 'offline' | 'away'

export interface AvatarProps {
  src?: string
  name: string
  size?: AvatarSize
  status?: AvatarStatus
  className?: string
}

const sizeStyles: Record<AvatarSize, string> = {
  sm: 'size-8 text-xs',
  md: 'size-10 text-sm',
  lg: 'size-12 text-base',
  xl: 'size-16 text-lg',
}

const statusDotSizeStyles: Record<AvatarSize, string> = {
  sm: 'size-2 border',
  md: 'size-2.5 border-2',
  lg: 'size-3 border-2',
  xl: 'size-3.5 border-2',
}

const statusColorStyles: Record<AvatarStatus, string> = {
  online: 'bg-success',
  offline: 'bg-text-secondary',
  away: 'bg-warning',
}

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean)

  if (parts.length === 0) {
    return '?'
  }

  if (parts.length === 1) {
    return parts[0].slice(0, 2).toUpperCase()
  }

  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase()
}

/**
 * User avatar with image fallback to initials and optional status indicator.
 * Displays a colored dot for online, offline, or away states.
 */
export function Avatar({
  src,
  name,
  size = 'md',
  status,
  className,
}: AvatarProps) {
  const [hasImageError, setHasImageError] = useState(false)
  const initials = useMemo(() => getInitials(name), [name])
  const showImage = Boolean(src) && !hasImageError

  return (
    <div className={cn('relative inline-flex shrink-0', className)}>
      <div
        className={cn(
          'flex items-center justify-center overflow-hidden rounded-full',
          'bg-accent/10 font-medium text-accent',
          'dark:bg-accent/20 dark:text-accent',
          sizeStyles[size],
        )}
        aria-label={name}
      >
        {showImage ? (
          <img
            src={src}
            alt={name}
            className="size-full object-cover"
            onError={() => setHasImageError(true)}
          />
        ) : (
          <span aria-hidden="true">{initials}</span>
        )}
      </div>

      {status && (
        <span
          className={cn(
            'absolute bottom-0 right-0 rounded-full border-bg-secondary',
            'dark:border-bg-secondary',
            statusDotSizeStyles[size],
            statusColorStyles[status],
          )}
          aria-label={`Status: ${status}`}
        />
      )}
    </div>
  )
}
