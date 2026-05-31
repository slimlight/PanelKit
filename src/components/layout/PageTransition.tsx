import { Outlet, useLocation } from 'react-router-dom'

/**
 * Applies a fade-in animation when the active route changes.
 */
export function PageTransition() {
  const location = useLocation()

  return (
    <div key={location.pathname} className="page-transition">
      <Outlet />
    </div>
  )
}
