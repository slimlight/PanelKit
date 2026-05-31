import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import { ThemeProvider, SidebarProvider } from './context'
import './index.css'

/**
 * React Router basename must be a path prefix (e.g. "/app"), not "./".
 * Omit it when the app is served from the domain root.
 */
function getRouterBasename(): string | undefined {
  const base = import.meta.env.BASE_URL

  if (!base || base === '/' || base === './') {
    return undefined
  }

  return base.endsWith('/') ? base.slice(0, -1) : base
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThemeProvider>
      <SidebarProvider>
        <BrowserRouter basename={getRouterBasename()}>
          <App />
        </BrowserRouter>
      </SidebarProvider>
    </ThemeProvider>
  </StrictMode>,
)
