import { Route, Routes } from 'react-router-dom'
import { AppLayout } from './components/layout/AppLayout'
import {
  AnalyticsPage,
  DashboardPage,
  NotFoundPage,
  NotificationsPage,
  SettingsPage,
  UsersPage,
} from './pages'

/**
 * Application routes wrapped in the shared dashboard layout.
 *
 * Layout structure:
 * ┌──────────┬─────────────────────────────┐
 * │ Sidebar  │ Navbar                      │
 * │ (fixed)  ├─────────────────────────────┤
 * │          │ Page content (fade-in)      │
 * └──────────┴─────────────────────────────┘
 */
function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route path="/" element={<DashboardPage />} />
        <Route path="/analytics" element={<AnalyticsPage />} />
        <Route path="/users" element={<UsersPage />} />
        <Route path="/notifications" element={<NotificationsPage />} />
        <Route path="/settings" element={<SettingsPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}

export default App
