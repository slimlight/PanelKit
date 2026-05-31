import { Bell, LogOut, Moon, Search, Settings, Sun, User } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { useTheme } from '../../hooks/useTheme'
import { cn } from '../../utils/cn'
import { Avatar } from '../ui/Avatar'
import { MenuButton } from './Sidebar'

export interface NavbarProps {
  pageTitle: string
  notificationCount: number
}

interface DropdownItem {
  label: string
  icon: typeof User
  href?: string
  onClick?: () => void
  variant?: 'default' | 'danger'
}

/**
 * Top navigation bar with page title, search, notifications, theme toggle,
 * and a user avatar dropdown menu.
 */
export function Navbar({ pageTitle, notificationCount }: NavbarProps) {
  const { theme, toggleTheme } = useTheme()
  const [isDropdownOpen, setIsDropdownOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!isDropdownOpen) {
      return
    }

    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsDropdownOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [isDropdownOpen])

  const dropdownItems: DropdownItem[] = [
    { label: 'Profile', icon: User },
    { label: 'Settings', icon: Settings, href: '/settings' },
    {
      label: 'Logout',
      icon: LogOut,
      variant: 'danger',
      onClick: () => setIsDropdownOpen(false),
    },
  ]

  const badgeLabel =
    notificationCount > 99 ? '99+' : String(notificationCount)

  return (
    <header
      className={cn(
        'sticky top-0 z-30 flex h-16 shrink-0 items-center justify-between gap-4',
        'border-b border-border bg-bg-primary px-4 dark:border-border dark:bg-bg-primary md:px-6',
      )}
    >
      <div className="flex min-w-0 items-center gap-3">
        <MenuButton className="md:hidden" />
        <h1 className="truncate text-lg font-medium text-text-primary dark:text-text-primary">
          {pageTitle}
        </h1>
      </div>

      <div className="flex items-center gap-2 md:gap-3">
        <div className="relative hidden md:block">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-text-secondary dark:text-text-secondary"
            aria-hidden="true"
          />
          <input
            type="search"
            placeholder="Search..."
            readOnly
            aria-label="Search"
            className={cn(
              'h-9 w-48 rounded-lg border border-border bg-bg-secondary pl-9 pr-3 text-sm',
              'text-text-primary placeholder:text-text-secondary outline-none',
              'transition-colors focus:border-accent focus:ring-2 focus:ring-accent/20',
              'dark:border-border dark:bg-bg-secondary dark:text-text-primary dark:placeholder:text-text-secondary',
              'lg:w-64',
            )}
          />
        </div>

        <button
          type="button"
          aria-label={`Notifications${notificationCount > 0 ? `, ${notificationCount} unread` : ''}`}
          className={cn(
            'relative inline-flex items-center justify-center rounded-lg p-2',
            'text-text-secondary transition-colors hover:bg-bg-tertiary hover:text-text-primary',
            'dark:text-text-secondary dark:hover:bg-bg-tertiary dark:hover:text-text-primary',
          )}
        >
          <Bell className="size-5" aria-hidden="true" />
          {notificationCount > 0 && (
            <span
              className={cn(
                'absolute -right-0.5 -top-0.5 flex min-w-[1.125rem] items-center justify-center',
                'rounded-full bg-danger px-1 text-[10px] font-semibold leading-none text-white',
                'dark:bg-danger',
              )}
            >
              {badgeLabel}
            </span>
          )}
        </button>

        <button
          type="button"
          onClick={toggleTheme}
          aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          className={cn(
            'inline-flex items-center justify-center rounded-lg p-2',
            'text-text-secondary transition-colors hover:bg-bg-tertiary hover:text-text-primary',
            'dark:text-text-secondary dark:hover:bg-bg-tertiary dark:hover:text-text-primary',
          )}
        >
          {theme === 'dark' ? (
            <Sun className="size-5" aria-hidden="true" />
          ) : (
            <Moon className="size-5" aria-hidden="true" />
          )}
        </button>

        <div ref={dropdownRef} className="relative">
          <button
            type="button"
            onClick={() => setIsDropdownOpen((prev) => !prev)}
            aria-expanded={isDropdownOpen}
            aria-haspopup="menu"
            aria-label="User menu"
            className={cn(
              'rounded-full transition-opacity hover:opacity-90',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2',
              'focus-visible:ring-offset-bg-primary dark:focus-visible:ring-offset-bg-primary',
            )}
          >
            <Avatar name="Alex Johnson" size="sm" status="online" />
          </button>

          {isDropdownOpen && (
            <div
              role="menu"
              className={cn(
                'absolute right-0 top-full z-50 mt-2 w-48 overflow-hidden rounded-xl',
                'border border-border bg-bg-secondary py-1 shadow-lg',
                'dark:border-border dark:bg-bg-secondary',
              )}
            >
              {dropdownItems.map((item) => {
                const Icon = item.icon
                const itemClassName = cn(
                  'flex w-full items-center gap-2 px-3 py-2 text-sm transition-colors',
                  item.variant === 'danger'
                    ? 'text-danger hover:bg-bg-tertiary dark:text-danger dark:hover:bg-bg-tertiary'
                    : 'text-text-primary hover:bg-bg-tertiary dark:text-text-primary dark:hover:bg-bg-tertiary',
                )

                if (item.href) {
                  return (
                    <Link
                      key={item.label}
                      to={item.href}
                      role="menuitem"
                      onClick={() => setIsDropdownOpen(false)}
                      className={itemClassName}
                    >
                      <Icon className="size-4 shrink-0" aria-hidden="true" />
                      {item.label}
                    </Link>
                  )
                }

                return (
                  <button
                    key={item.label}
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      item.onClick?.()
                      setIsDropdownOpen(false)
                    }}
                    className={itemClassName}
                  >
                    <Icon className="size-4 shrink-0" aria-hidden="true" />
                    {item.label}
                  </button>
                )
              })}
            </div>
          )}
        </div>
      </div>
    </header>
  )
}
