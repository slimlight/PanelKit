import { FileQuestion } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { Button } from '../components/ui/Button'

/**
 * 404 page shown when no route matches.
 */
export function NotFoundPage() {
  const navigate = useNavigate()

  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 px-4 text-center">
      <div
        className="flex size-16 items-center justify-center rounded-2xl bg-bg-tertiary text-text-secondary dark:bg-bg-tertiary dark:text-text-secondary"
        aria-hidden="true"
      >
        <FileQuestion className="size-8" />
      </div>

      <div className="max-w-md">
        <h2 className="text-2xl font-semibold text-text-primary dark:text-text-primary">
          Page not found
        </h2>
        <p className="mt-2 text-sm text-text-secondary dark:text-text-secondary">
          The page you are looking for does not exist or may have been moved.
        </p>
      </div>

      <Button variant="primary" onClick={() => navigate('/')}>
        Back to Dashboard
      </Button>
    </div>
  )
}

export default NotFoundPage
