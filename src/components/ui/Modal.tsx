import { X } from 'lucide-react'
import { useEffect, type ReactNode } from 'react'
import { cn } from '../../utils/cn'

export interface ModalProps {
  isOpen: boolean
  onClose: () => void
  title: string
  children: ReactNode
  className?: string
}

/**
 * Centered overlay dialog with backdrop dismiss and escape key support.
 */
export function Modal({
  isOpen,
  onClose,
  title,
  children,
  className,
}: ModalProps) {
  useEffect(() => {
    if (!isOpen) {
      return
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = ''
    }
  }, [isOpen, onClose])

  if (!isOpen) {
    return null
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <button
        type="button"
        aria-label="Close modal"
        className="absolute inset-0 bg-black/50 dark:bg-black/60"
        onClick={onClose}
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        className={cn(
          'relative z-10 w-full max-w-md rounded-xl border border-border bg-bg-secondary shadow-xl',
          'dark:border-border dark:bg-bg-secondary',
          className,
        )}
      >
        <div className="flex items-center justify-between border-b border-border px-6 py-4 dark:border-border">
          <h2
            id="modal-title"
            className="text-lg font-medium text-text-primary dark:text-text-primary"
          >
            {title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className={cn(
              'inline-flex items-center justify-center rounded-lg p-1.5',
              'text-text-secondary transition-colors hover:bg-bg-tertiary hover:text-text-primary',
              'dark:text-text-secondary dark:hover:bg-bg-tertiary dark:hover:text-text-primary',
            )}
          >
            <X className="size-5" aria-hidden="true" />
          </button>
        </div>

        <div className="px-6 py-4">{children}</div>
      </div>
    </div>
  )
}
