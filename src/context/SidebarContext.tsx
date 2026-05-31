import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react'

interface SidebarContextValue {
  isCollapsed: boolean
  toggle: () => void
  isMobileOpen: boolean
  setMobileOpen: (open: boolean) => void
  openMobile: () => void
  closeMobile: () => void
}

const SidebarContext = createContext<SidebarContextValue | undefined>(undefined)

interface SidebarProviderProps {
  children: ReactNode
}

/**
 * Provides sidebar collapse and mobile drawer state.
 */
export function SidebarProvider({ children }: SidebarProviderProps) {
  const [isCollapsed, setIsCollapsed] = useState(false)
  const [isMobileOpen, setIsMobileOpen] = useState(false)

  const toggle = useCallback(() => {
    setIsCollapsed((prev) => !prev)
  }, [])

  const setMobileOpen = useCallback((open: boolean) => {
    setIsMobileOpen(open)
  }, [])

  const openMobile = useCallback(() => {
    setIsMobileOpen(true)
  }, [])

  const closeMobile = useCallback(() => {
    setIsMobileOpen(false)
  }, [])

  const value = useMemo(
    () => ({
      isCollapsed,
      toggle,
      isMobileOpen,
      setMobileOpen,
      openMobile,
      closeMobile,
    }),
    [isCollapsed, toggle, isMobileOpen, setMobileOpen, openMobile, closeMobile],
  )

  return (
    <SidebarContext.Provider value={value}>{children}</SidebarContext.Provider>
  )
}

/**
 * Access sidebar layout state and controls.
 */
export function useSidebarContext(): SidebarContextValue {
  const context = useContext(SidebarContext)
  if (context === undefined) {
    throw new Error('useSidebarContext must be used within a SidebarProvider')
  }
  return context
}

export { SidebarContext }
