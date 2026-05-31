import { useLocation } from 'react-router-dom'
import { useMediaQuery } from '../../hooks/useMediaQuery'
import { useSidebar } from '../../hooks/useSidebar'
import { cn } from '../../utils/cn'
import { Navbar } from './Navbar'
import { PageTransition } from './PageTransition'
import { Sidebar } from './Sidebar'

const pageTitles: Record<string, string> = {
  '/': 'Dashboard',
  '/analytics': 'Analytics',
  '/users': 'Team Members',
  '/notifications': 'Notifications',
  '/settings': 'Settings',
}

/**
 * Root layout: fixed sidebar on the left, navbar + page content on the right.
 * Main content offset animates when the sidebar collapses or expands.
 */
export function AppLayout() {
  const location = useLocation()
  const { isCollapsed } = useSidebar()
  const isMobile = useMediaQuery('(max-width: 767px)')
  const title = pageTitles[location.pathname] ?? 'Page Not Found'

  return (
    <div className="flex min-h-screen bg-bg-primary dark:bg-bg-primary">
      <Sidebar />

      <div
        className={cn(
          'flex min-h-screen min-w-0 flex-1 flex-col transition-all duration-300 ease-in-out',
          isMobile ? 'ml-0' : isCollapsed ? 'md:ml-20' : 'md:ml-64',
        )}
      >
        <Navbar pageTitle={title} notificationCount={3} />

        <main className="flex-1 overflow-x-hidden p-4 md:p-6">
          <PageTransition />
        </main>
      </div>
    </div>
  )
}

export { Sidebar, MenuButton } from './Sidebar'
export { Navbar, type NavbarProps } from './Navbar'
export { PageTransition } from './PageTransition'
