import { createBrowserRouter } from 'react-router-dom'

import { AppShell } from '@/app/layouts/AppShell'
import { ProtectedRoute } from '@/app/router/ProtectedRoute'
import { AdminPromptPage } from '@/pages/AdminPrompt'
import { AuthPage } from '@/pages/Auth'
import { ChatPage } from '@/pages/Chat'
import { DashboardPage } from '@/pages/Dashboard'
import { HistoryPage, SessionDetailPage } from '@/pages/History'
import { ModulesPage } from '@/pages/Modules'
import { NotFoundPage, RouteErrorPage } from '@/pages/NotFound'
import { SettingsPage } from '@/pages/Settings'

export const router = createBrowserRouter([
  {
    path: '/login',
    element: <AuthPage />,
  },
  {
    path: '/',
    element: (
      <ProtectedRoute>
        <AppShell />
      </ProtectedRoute>
    ),
    errorElement: <RouteErrorPage />,
    children: [
      { index: true, element: <DashboardPage /> },
      { path: 'chat', element: <ChatPage /> },
      { path: 'history', element: <HistoryPage /> },
      { path: 'history/:sessionId', element: <SessionDetailPage /> },
      { path: 'modules', element: <ModulesPage /> },
      { path: 'settings', element: <SettingsPage /> },
      { path: 'admin/pre-prompt', element: <AdminPromptPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
])
