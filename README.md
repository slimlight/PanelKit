# SaaS Dashboard UI Kit

A production-grade, sellable dashboard UI kit built with React, TypeScript, and Tailwind CSS — drop it into any SaaS product and customize from there.

## Tech Stack

- **React 18** — functional components
- **TypeScript** — strict mode
- **Tailwind CSS v3** — utility-first styling with CSS variable theming
- **Vite** — dev server and production builds
- **React Router v6** — client-side routing
- **Recharts** — chart components
- **Lucide React** — icons
- **clsx + tailwind-merge** — conditional class names

## Getting Started

```bash
npm install
npm run dev
```

Open the URL shown in the terminal (typically `http://localhost:5173`).

### Other scripts

```bash
npm run build    # production build to dist/
npm run preview  # preview the production build locally
```

## Folder Structure

```
src/
├── assets/           # Static assets (SVGs, logos)
├── components/
│   ├── ui/           # Primitives: Button, Badge, Card, Input, Modal, Avatar, Toggle
│   ├── layout/       # Sidebar, Navbar, PageHeader, AppLayout, PageTransition
│   ├── charts/       # AreaChart, BarChart, DonutChart
│   ├── tables/       # DataTable
│   └── widgets/      # StatCard, UserModal
├── context/          # ThemeContext, SidebarContext
├── data/             # Mock data (mockAnalytics, mockUsers)
├── hooks/            # useTheme, useSidebar, useMediaQuery
├── pages/            # Route-level page components
├── types/            # Shared TypeScript interfaces
└── utils/            # cn() helper and formatters
```

## Pages

| Route | Page | Description |
|-------|------|-------------|
| `/` | Dashboard | Overview placeholder |
| `/analytics` | Analytics | Stats, charts, and top pages table |
| `/users` | Team Members | Filterable user table with edit modal |
| `/notifications` | Notifications | Notifications feed placeholder |
| `/settings` | Settings | Profile, password, notifications, appearance, danger zone |
| `*` | Not Found | 404 page with link back to dashboard |

## Components Included

### UI Primitives (`components/ui/`)

- **Button** — primary, secondary, ghost, danger variants with loading state
- **Badge** — semantic pill labels (success, warning, danger, info, neutral)
- **Card** — bordered surface container with configurable padding
- **Input** — labeled input with icons, helper text, and error state
- **Modal** — centered dialog with backdrop dismiss
- **Avatar** — image with initials fallback and status dot
- **Toggle** — animated switch (sm / md)

### Layout (`components/layout/`)

- **Sidebar** — collapsible nav with mobile drawer
- **Navbar** — search, notifications, theme toggle, user menu
- **PageHeader** — page title and action slot
- **AppLayout** — root shell (sidebar + navbar + content)
- **PageTransition** — route fade-in animation
- **MenuButton** — mobile sidebar trigger

### Charts (`components/charts/`)

- **AreaChart** — smooth area chart with gradient fill
- **BarChart** — rounded bar chart
- **DonutChart** — donut with center total and legend

### Tables (`components/tables/`)

- **DataTable** — generic typed table with sort, search, and pagination

### Widgets (`components/widgets/`)

- **StatCard** — metric summary with trend indicator
- **UserModal** — team member edit form

## Features

- Light / dark mode with localStorage persistence
- Collapsible sidebar (icon-only mode on desktop)
- Mobile slide-in sidebar drawer
- Accent color picker (6 presets)
- Fully responsive layouts
- Vercel-ready with SPA rewrites (`vercel.json`)

## Deploying to Vercel

1. Push the repo to GitHub and import it in Vercel
2. Framework preset: **Vite** (auto-detected)
3. Build command: `npm run build`
4. Output directory: `dist`
5. Redeploy after pulling the latest changes

The app uses `base: '/'` and `vercel.json` rewrites so client-side routes work on refresh.

---

Built with Cursor + React + Tailwind CSS
