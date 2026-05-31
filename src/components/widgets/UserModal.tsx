import { useEffect, useState } from 'react'
import { Button } from '../ui/Button'
import { Input } from '../ui/Input'
import { Modal } from '../ui/Modal'
import { cn } from '../../utils/cn'
import {
  userRoles,
  type User,
  type UserRole,
  type UserStatus,
} from '../../data/mockUsers'

export interface UserModalProps {
  isOpen: boolean
  user: User | null
  onClose: () => void
}

/**
 * Modal form for viewing and editing team member details.
 * UI-only — Save closes the modal without persisting changes.
 */
export function UserModal({ isOpen, user, onClose }: UserModalProps) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [role, setRole] = useState<UserRole>('Viewer')
  const [status, setStatus] = useState<UserStatus>('Active')

  useEffect(() => {
    if (user) {
      setName(user.name)
      setEmail(user.email)
      setRole(user.role)
      setStatus(user.status)
    }
  }, [user])

  if (!user) {
    return null
  }

  const handleSave = () => {
    onClose()
  }

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Edit Team Member">
      <div className="flex flex-col gap-4">
        <Input
          label="Name"
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder="Full name"
        />

        <Input
          label="Email"
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="email@company.com"
        />

        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="user-role"
            className="text-sm font-medium text-text-primary dark:text-text-primary"
          >
            Role
          </label>
          <select
            id="user-role"
            value={role}
            onChange={(event) => setRole(event.target.value as UserRole)}
            className={cn(
              'h-10 rounded-lg border border-border bg-bg-primary px-3 text-sm',
              'text-text-primary outline-none transition-colors',
              'focus:border-accent focus:ring-2 focus:ring-accent/20',
              'dark:border-border dark:bg-bg-primary dark:text-text-primary',
            )}
          >
            {userRoles.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>

        <div className="flex items-center justify-between rounded-lg border border-border px-3 py-2.5 dark:border-border">
          <div>
            <p className="text-sm font-medium text-text-primary dark:text-text-primary">
              Status
            </p>
            <p className="text-xs text-text-secondary dark:text-text-secondary">
              {status === 'Active' ? 'User can access the platform' : 'User access is disabled'}
            </p>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={status === 'Active'}
            aria-label="Toggle user status"
            onClick={() =>
              setStatus((prev) => (prev === 'Active' ? 'Inactive' : 'Active'))
            }
            className={cn(
              'relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors',
              status === 'Active' ? 'bg-accent' : 'bg-bg-tertiary dark:bg-bg-tertiary',
            )}
          >
            <span
              className={cn(
                'inline-block size-4 rounded-full bg-white transition-transform',
                status === 'Active' ? 'translate-x-6' : 'translate-x-1',
              )}
            />
          </button>
        </div>

        <div className="mt-2 flex justify-end gap-3">
          <Button variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button variant="primary" onClick={handleSave}>
            Save
          </Button>
        </div>
      </div>
    </Modal>
  )
}
