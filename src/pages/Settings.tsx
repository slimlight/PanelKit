import { Camera, Moon, Sun } from 'lucide-react'
import { useEffect, useState, type ChangeEvent } from 'react'
import { PageHeader } from '../components/layout/PageHeader'
import { Avatar } from '../components/ui/Avatar'
import { Button } from '../components/ui/Button'
import { Card } from '../components/ui/Card'
import { Input } from '../components/ui/Input'
import { Toggle } from '../components/ui/Toggle'
import { useTheme } from '../hooks/useTheme'
import type { Theme } from '../context/ThemeContext'
import { cn } from '../utils/cn'

interface NotificationSetting {
  id: string
  label: string
  description: string
}

interface AccentPreset {
  id: string
  label: string
  light: { accent: string; hover: string }
  dark: { accent: string; hover: string }
  swatch: string
}

const notificationSettings: NotificationSetting[] = [
  {
    id: 'email',
    label: 'Email notifications',
    description: 'Receive email updates about your account activity.',
  },
  {
    id: 'push',
    label: 'Push notifications',
    description: 'Get push notifications on your devices in real time.',
  },
  {
    id: 'digest',
    label: 'Weekly digest',
    description: 'A summary of your workspace activity every Monday.',
  },
  {
    id: 'marketing',
    label: 'Marketing emails',
    description: 'Product news, tips, and promotional offers.',
  },
  {
    id: 'security',
    label: 'Security alerts',
    description: 'Important alerts about login attempts and security changes.',
  },
]

const accentPresets: AccentPreset[] = [
  {
    id: 'blue',
    label: 'Blue',
    swatch: '#2563eb',
    light: { accent: '#2563eb', hover: '#1d4ed8' },
    dark: { accent: '#3b82f6', hover: '#60a5fa' },
  },
  {
    id: 'green',
    label: 'Green',
    swatch: '#16a34a',
    light: { accent: '#16a34a', hover: '#15803d' },
    dark: { accent: '#22c55e', hover: '#4ade80' },
  },
  {
    id: 'purple',
    label: 'Purple',
    swatch: '#7c3aed',
    light: { accent: '#7c3aed', hover: '#6d28d9' },
    dark: { accent: '#8b5cf6', hover: '#a78bfa' },
  },
  {
    id: 'orange',
    label: 'Orange',
    swatch: '#ea580c',
    light: { accent: '#ea580c', hover: '#c2410c' },
    dark: { accent: '#f97316', hover: '#fb923c' },
  },
  {
    id: 'pink',
    label: 'Pink',
    swatch: '#db2777',
    light: { accent: '#db2777', hover: '#be185d' },
    dark: { accent: '#ec4899', hover: '#f472b6' },
  },
  {
    id: 'teal',
    label: 'Teal',
    swatch: '#0d9488',
    light: { accent: '#0d9488', hover: '#0f766e' },
    dark: { accent: '#14b8a6', hover: '#2dd4bf' },
  },
]

const ACCENT_STORAGE_KEY = 'accent-preset'

function applyAccentPreset(preset: AccentPreset, theme: Theme) {
  const colors = theme === 'dark' ? preset.dark : preset.light
  document.documentElement.style.setProperty('--color-accent', colors.accent)
  document.documentElement.style.setProperty('--color-accent-hover', colors.hover)
}

function SectionTitle({ children }: { children: string }) {
  return (
    <h3 className="text-lg font-medium text-text-primary dark:text-text-primary">
      {children}
    </h3>
  )
}

function FieldLabel({ htmlFor, children }: { htmlFor?: string; children: string }) {
  return (
    <label
      htmlFor={htmlFor}
      className="text-sm font-medium text-text-primary dark:text-text-primary"
    >
      {children}
    </label>
  )
}

/**
 * Settings page with profile, security, notification, and appearance preferences.
 */
export function SettingsPage() {
  const { theme, setTheme } = useTheme()

  const [name, setName] = useState('Alex Johnson')
  const [email, setEmail] = useState('alex.johnson@saasify.io')
  const [bio, setBio] = useState('Product lead building tools for modern teams.')

  const [currentPassword, setCurrentPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')

  const [notifications, setNotifications] = useState({
    email: true,
    push: true,
    digest: false,
    marketing: false,
    security: true,
  })

  const [accentId, setAccentId] = useState(() => {
    if (typeof window === 'undefined') {
      return 'blue'
    }
    return localStorage.getItem(ACCENT_STORAGE_KEY) ?? 'blue'
  })

  useEffect(() => {
    const preset = accentPresets.find((item) => item.id === accentId) ?? accentPresets[0]
    applyAccentPreset(preset, theme)
  }, [accentId, theme])

  const handleAccentChange = (id: string) => {
    setAccentId(id)
    localStorage.setItem(ACCENT_STORAGE_KEY, id)
  }

  const handleNotificationChange =
    (key: keyof typeof notifications) => (checked: boolean) => {
      setNotifications((prev) => ({ ...prev, [key]: checked }))
    }

  const handleBioChange = (event: ChangeEvent<HTMLTextAreaElement>) => {
    setBio(event.target.value)
  }

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Settings"
        subtitle="Manage your account preferences and workspace settings"
      />

      <Card>
        <div className="flex flex-col gap-6">
          <SectionTitle>Profile</SectionTitle>

          <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
            <button
              type="button"
              aria-label="Upload avatar"
              className="group relative mx-auto shrink-0 sm:mx-0"
            >
              <Avatar name={name} size="xl" />
              <span
                className={cn(
                  'absolute inset-0 flex items-center justify-center rounded-full',
                  'bg-black/40 opacity-0 transition-opacity group-hover:opacity-100',
                )}
              >
                <Camera className="size-6 text-white" aria-hidden="true" />
              </span>
              <span
                className={cn(
                  'absolute bottom-0 right-0 flex size-8 items-center justify-center',
                  'rounded-full border-2 border-bg-secondary bg-accent text-white',
                  'dark:border-bg-secondary',
                )}
              >
                <Camera className="size-4" aria-hidden="true" />
              </span>
            </button>

            <div className="flex flex-1 flex-col gap-4">
              <Input
                label="Name"
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="Your full name"
              />
              <Input
                label="Email"
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="you@company.com"
              />
              <div className="flex flex-col gap-1.5">
                <FieldLabel htmlFor="bio">Bio</FieldLabel>
                <textarea
                  id="bio"
                  value={bio}
                  onChange={handleBioChange}
                  rows={4}
                  placeholder="Tell us a little about yourself..."
                  className={cn(
                    'rounded-lg border border-border bg-bg-primary px-3 py-2 text-sm',
                    'text-text-primary placeholder:text-text-secondary outline-none',
                    'transition-colors focus:border-accent focus:ring-2 focus:ring-accent/20',
                    'dark:border-border dark:bg-bg-primary dark:text-text-primary dark:placeholder:text-text-secondary',
                  )}
                />
              </div>
            </div>
          </div>

          <div className="flex justify-end">
            <Button variant="primary">Save Changes</Button>
          </div>
        </div>
      </Card>

      <Card>
        <div className="flex flex-col gap-6">
          <SectionTitle>Password</SectionTitle>

          <Input
            label="Current password"
            type="password"
            value={currentPassword}
            onChange={(event) => setCurrentPassword(event.target.value)}
            placeholder="Enter current password"
          />
          <Input
            label="New password"
            type="password"
            value={newPassword}
            onChange={(event) => setNewPassword(event.target.value)}
            placeholder="Enter new password"
          />
          <Input
            label="Confirm password"
            type="password"
            value={confirmPassword}
            onChange={(event) => setConfirmPassword(event.target.value)}
            placeholder="Confirm new password"
          />

          <div className="flex justify-end">
            <Button variant="primary">Update Password</Button>
          </div>
        </div>
      </Card>

      <Card>
        <div className="flex flex-col gap-6">
          <SectionTitle>Notifications</SectionTitle>

          <div className="flex flex-col divide-y divide-border dark:divide-border">
            {notificationSettings.map((setting) => (
              <div
                key={setting.id}
                className="flex items-center justify-between gap-4 py-4 first:pt-0 last:pb-0"
              >
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium text-text-primary dark:text-text-primary">
                    {setting.label}
                  </p>
                  <p className="mt-0.5 text-sm text-text-secondary dark:text-text-secondary">
                    {setting.description}
                  </p>
                </div>
                <Toggle
                  checked={notifications[setting.id as keyof typeof notifications]}
                  onChange={handleNotificationChange(
                    setting.id as keyof typeof notifications,
                  )}
                  aria-label={setting.label}
                />
              </div>
            ))}
          </div>
        </div>
      </Card>

      <Card>
        <div className="flex flex-col gap-6">
          <SectionTitle>Appearance</SectionTitle>

          <div className="flex flex-col gap-3">
            <FieldLabel>Theme</FieldLabel>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {(['light', 'dark'] as Theme[]).map((option) => {
                const isSelected = theme === option
                const Icon = option === 'light' ? Sun : Moon

                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setTheme(option)}
                    className={cn(
                      'flex items-center gap-3 rounded-xl border p-4 text-left transition-colors',
                      isSelected
                        ? 'border-accent bg-accent/5 ring-2 ring-accent/20 dark:border-accent dark:bg-accent/10'
                        : 'border-border bg-bg-primary hover:bg-bg-tertiary dark:border-border dark:bg-bg-primary dark:hover:bg-bg-tertiary',
                    )}
                  >
                    <span
                      className={cn(
                        'flex size-10 items-center justify-center rounded-lg',
                        isSelected
                          ? 'bg-accent text-white'
                          : 'bg-bg-tertiary text-text-secondary dark:bg-bg-tertiary dark:text-text-secondary',
                      )}
                    >
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-sm font-medium capitalize text-text-primary dark:text-text-primary">
                        {option} mode
                      </p>
                      <p className="text-xs text-text-secondary dark:text-text-secondary">
                        {option === 'light'
                          ? 'Clean and bright interface'
                          : 'Easy on the eyes in low light'}
                      </p>
                    </div>
                  </button>
                )
              })}
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <FieldLabel>Accent color</FieldLabel>
            <div className="flex flex-wrap gap-3">
              {accentPresets.map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  aria-label={`${preset.label} accent color`}
                  aria-pressed={accentId === preset.id}
                  onClick={() => handleAccentChange(preset.id)}
                  className={cn(
                    'flex flex-col items-center gap-2 rounded-xl border p-3 transition-colors',
                    accentId === preset.id
                      ? 'border-accent ring-2 ring-accent/20'
                      : 'border-border hover:border-text-secondary dark:border-border dark:hover:border-text-secondary',
                  )}
                >
                  <span
                    className="size-8 rounded-full"
                    style={{ backgroundColor: preset.swatch }}
                  />
                  <span className="text-xs font-medium text-text-secondary dark:text-text-secondary">
                    {preset.label}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </Card>

      <Card className="border-danger/40 dark:border-danger/40">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <SectionTitle>Danger Zone</SectionTitle>
            <p className="mt-1 text-sm text-text-secondary dark:text-text-secondary">
              Permanently delete your account and all associated data. This action
              cannot be undone.
            </p>
          </div>
          <Button variant="danger" className="shrink-0">
            Delete Account
          </Button>
        </div>
      </Card>
    </div>
  )
}

export default SettingsPage
