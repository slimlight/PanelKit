import { useSidebarContext } from '../context/SidebarContext'

/**
 * Hook for sidebar collapse and mobile drawer state.
 */
export function useSidebar() {
  return useSidebarContext()
}
