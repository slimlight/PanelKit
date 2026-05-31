import {
  BarChart3,
  Bell,
  LayoutDashboard,
  LogOut,
  Menu,
  PanelLeftClose,
  PanelLeftOpen,
  Settings,
  Users,
  type LucideIcon,
} from 'lucide-react'
import { useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useSidebar } from '../../hooks/useSidebar'
import { useMediaQuery } from '../../hooks/useMediaQuery'
import { cn } from '../../utils/cn'
import { Avatar } from '../ui/Avatar'

interface NavItem {
  label: string
  path: string
  icon: LucideIcon
}

interface NavSection {
  title: string
  items: NavItem[]
}

const navSections: NavSection[] = [
  {
    title: 'Main',
    items: [
      { label: 'Dashboard', path: '/', icon: LayoutDashboard },
      { label: 'Analytics', path: '/analytics', icon: BarChart3 },
    ],
  },
  {
    title: 'Management',
    items: [
      { label: 'Users', path: '/users', icon: Users },
      { label: 'Notifications', path: '/notifications', icon: Bell },
    ],
  },
  {
    title: 'Account',
    items: [{ label: 'Settings', path: '/settings', icon: Settings }],
  },
]

function isActivePath(pathname: string, path: string): boolean {
  if (path === '/') {
    return pathname === '/'
  }
  return pathname === path || pathname.startsWith(`${path}/`)
}

interface SidebarNavItemProps {
  item: NavItem
  isCollapsed: boolean
  onNavigate?: () => void
}

function SidebarNavItem({ item, isCollapsed, onNavigate }: SidebarNavItemProps) {
  const location = useLocation()
  const isActive = isActivePath(location.pathname, item.path)
  const Icon = item.icon

  return (
    <Link
      to={item.path}
      onClick={onNavigate}
      title={isCollapsed ? item.label : undefined}
      className={cn(
        'group flex items-center rounded-lg text-sm font-medium transition-colors',
        isCollapsed ? 'justify-center px-2 py-2.5' : 'gap-3 px-3 py-2.5',
        isActive
          ? 'bg-accent/10 text-accent dark:bg-accent/20 dark:text-accent'
          : 'text-text-secondary hover:bg-bg-tertiary hover:text-text-primary dark:hover:bg-bg-tertiary dark:hover:text-text-primary',
      )}
    >
      <Icon
        className={cn(
          'size-5 shrink-0',
          isActive ? 'text-accent' : 'text-text-secondary group-hover:text-text-primary',
        )}
        aria-hidden="true"
      />
      <span
        className={cn(
          'truncate transition-all duration-300 ease-in-out',
          isCollapsed
            ? 'w-0 overflow-hidden opacity-0'
            : 'w-auto opacity-100',
        )}
      >
        {item.label}
      </span>
    </Link>
  )
}

export interface MenuButtonProps {
  className?: string
}

/**
 * Hamburger button that opens the mobile sidebar drawer.
 * Intended for use in the Navbar on viewports below 768px.
 */
export function MenuButton({ className }: MenuButtonProps) {
  const { openMobile } = useSidebar()

  return (
    <button
      type="button"
      onClick={openMobile}
      aria-label="Open navigation menu"
      className={cn(
        'inline-flex items-center justify-center rounded-lg p-2',
        'text-text-secondary transition-colors hover:bg-bg-tertiary hover:text-text-primary',
        'dark:text-text-secondary dark:hover:bg-bg-tertiary dark:hover:text-text-primary',
        className,
      )}
    >
      <Menu className="size-5" aria-hidden="true" />
    </button>
  )
}

/**
 * Collapsible sidebar with grouped navigation, user profile footer,
 * and a mobile slide-in drawer with overlay.
 */
export function Sidebar() {
  const location = useLocation()
  const isMobile = useMediaQuery('(max-width: 767px)')
  const { isCollapsed, toggle, isMobileOpen, closeMobile } = useSidebar()

  const showCollapsed = isCollapsed && !isMobile

  useEffect(() => {
    if (isMobile) {
      closeMobile()
    }
  }, [location.pathname, isMobile, closeMobile])

  return (
    <>
      {isMobile && isMobileOpen && (
        <button
          type="button"
          aria-label="Close navigation menu"
          className="fixed inset-0 z-40 bg-black/50 transition-opacity duration-300 ease-in-out dark:bg-black/60"
          onClick={closeMobile}
        />
      )}

      <aside
        className={cn(
          'fixed inset-y-0 left-0 z-50 flex flex-col border-r border-border bg-bg-secondary',
          'transition-all duration-300 ease-in-out dark:border-border dark:bg-bg-secondary',
          isMobile
            ? cn('w-64', isMobileOpen ? 'translate-x-0' : '-translate-x-full')
            : cn('translate-x-0', showCollapsed ? 'w-20' : 'w-64'),
        )}
      >
        <div
          className={cn(
            'flex h-16 shrink-0 items-center border-b border-border dark:border-border',
            showCollapsed ? 'justify-center px-2' : 'justify-between px-4',
          )}
        >
          {showCollapsed ? (
            <div className="flex size-8 items-center justify-center rounded-lg bg-accent text-sm font-bold text-white">
              S
            </div>
          ) : (
            <>
              <div className="flex items-center gap-2 overflow-hidden">
                <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-accent text-sm font-bold text-white">
                  S
                </div>
                <span className="truncate text-base font-semibold text-text-primary dark:text-text-primary">
                  SaaS Kit
                </span>
              </div>

              <button
                type="button"
                onClick={toggle}
                aria-label="Collapse sidebar"
                className={cn(
                  'inline-flex items-center justify-center rounded-lg p-2',
                  'text-text-secondary transition-colors hover:bg-bg-tertiary hover:text-text-primary',
                  'dark:text-text-secondary dark:hover:bg-bg-tertiary dark:hover:text-text-primary',
                )}
              >
                <PanelLeftClose className="size-5" aria-hidden="true" />
              </button>
            </>
          )}
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-4">
          <div className="flex flex-col gap-6">
            {navSections.map((section) => (
              <div key={section.title}>
                <p
                  className={cn(
                    'mb-2 px-3 text-xs font-semibold uppercase tracking-wider text-text-secondary',
                    'transition-all duration-300 ease-in-out dark:text-text-secondary',
                    showCollapsed
                      ? 'h-0 overflow-hidden opacity-0'
                      : 'h-auto opacity-100',
                  )}
                >
                  {section.title}
                </p>
                <ul className="flex flex-col gap-1">
                  {section.items.map((item) => (
                    <li key={item.path}>
                      <SidebarNavItem
                        item={item}
                        isCollapsed={showCollapsed}
                        onNavigate={isMobile ? closeMobile : undefined}
                      />
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </nav>

        {!isMobile && showCollapsed && (
          <div className="flex justify-center px-3 pb-2">
            <button
              type="button"
              onClick={toggle}
              aria-label="Expand sidebar"
              className={cn(
                'inline-flex items-center justify-center rounded-lg p-2',
                'text-text-secondary transition-colors hover:bg-bg-tertiary hover:text-text-primary',
                'dark:text-text-secondary dark:hover:bg-bg-tertiary dark:hover:text-text-primary',
              )}
            >
              <PanelLeftOpen className="size-5" aria-hidden="true" />
            </button>
          </div>
        )}

        <div
          className={cn(
            'shrink-0 border-t border-border p-3 dark:border-border',
            showCollapsed ? 'flex flex-col items-center gap-3' : 'flex items-center gap-3',
          )}
        >
          <Avatar name="Alex Johnson" size="md" status="online" />

          <div
            className={cn(
              'min-w-0 flex-1 transition-all duration-300 ease-in-out',
              showCollapsed
                ? 'hidden w-0 overflow-hidden opacity-0'
                : 'block opacity-100',
            )}
          >
            <p className="truncate text-sm font-medium text-text-primary dark:text-text-primary">
              Alex Johnson
            </p>
            <p className="truncate text-xs text-text-secondary dark:text-text-secondary">
              Admin
            </p>
          </div>

          <button
            type="button"
            aria-label="Log out"
            className={cn(
              'inline-flex shrink-0 items-center justify-center rounded-lg p-2',
              'text-text-secondary transition-colors hover:bg-bg-tertiary hover:text-danger',
              'dark:text-text-secondary dark:hover:bg-bg-tertiary dark:hover:text-danger',
            )}
          >
            <LogOut className="size-5" aria-hidden="true" />
          </button>
        </div>
      </aside>
    </>
  )
}
