import { lazy, Suspense, useEffect } from 'react'
import { BrowserRouter, Routes, Route, useLocation, Navigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import { Sidebar } from './components/sidebar'
import { DemoBanner } from './components/demo-banner'
import { ProtectedRoute, PublicRoute } from './components/protected-route'
import { useAuth } from './lib/auth-context'
import LandingPage from './app/landing/page'
import './index.css'

const DashboardPage = lazy(() => import('./app/page'))
const AccountsPage = lazy(() => import('./app/accounts/page'))
const BudgetsPage = lazy(() => import('./app/budgets/page'))
const GoalsPage = lazy(() => import('./app/goals/page'))
const TransactionsPage = lazy(() => import('./app/transactions/page'))
const PortfolioPage = lazy(() => import('./app/portfolio/page'))
const ReportsPage = lazy(() => import('./app/reports/page'))
const AuthPage = lazy(() => import('./app/auth/page'))

function PageLoader() {
  return (
    <div className="flex items-center justify-center py-20">
      <div className="h-8 w-8 animate-spin rounded-full border-2 border-primary border-t-transparent" />
    </div>
  )
}

function HomeRoute() {
  const { isAuthenticated, isDemo } = useAuth()
  if (isAuthenticated || isDemo) {
    return <DashboardPage />
  }
  return <LandingPage />
}

function DemoRoute() {
  const { isDemo, enterDemo } = useAuth()

  useEffect(() => {
    if (!isDemo) enterDemo()
  }, [enterDemo, isDemo])

  return isDemo ? <DashboardPage /> : <PageLoader />
}

function AnimatedRoutes() {
  const location = useLocation()

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -8 }}
        transition={{ duration: 0.18, ease: 'easeInOut' }}
        className="min-h-full w-full"
      >
        <Suspense fallback={<PageLoader />}>
          <Routes location={location}>
            <Route path="/auth" element={<PublicRoute><AuthPage /></PublicRoute>} />
            <Route path="/demo" element={<DemoRoute />} />
            <Route path="/auth/demo" element={<DemoRoute />} />
            <Route path="/welcome" element={<LandingPage />} />
            <Route path="/" element={<HomeRoute />} />
            <Route path="/accounts" element={<ProtectedRoute><AccountsPage /></ProtectedRoute>} />
            <Route path="/transactions" element={<ProtectedRoute><TransactionsPage /></ProtectedRoute>} />
            <Route path="/portfolio" element={<ProtectedRoute><PortfolioPage /></ProtectedRoute>} />
            <Route path="/reports" element={<ProtectedRoute><ReportsPage /></ProtectedRoute>} />
            <Route path="/budgets" element={<ProtectedRoute><BudgetsPage /></ProtectedRoute>} />
            <Route path="/goals" element={<ProtectedRoute><GoalsPage /></ProtectedRoute>} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </motion.div>
    </AnimatePresence>
  )
}

function Layout() {
  const location = useLocation()
  const { isAuthenticated, isDemo } = useAuth()
  const isAppRoute = isAuthenticated || isDemo
  const showShell =
    isAppRoute &&
    location.pathname !== '/auth' &&
    location.pathname !== '/welcome'

  return (
    <div className="flex min-h-svh w-full min-w-0 flex-col bg-background lg:flex-row">
      {/* Skip-to-content accessibility link */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-primary-foreground focus:outline-none"
      >
        Skip to main content
      </a>

      {showShell && <Sidebar />}
      <main
        id="main-content"
        className={showShell ? 'w-full min-w-0 flex-1 pb-[calc(4.5rem+env(safe-area-inset-bottom,0px))] lg:pb-0' : 'w-full min-w-0 flex-1'}
      >
        {showShell && isDemo && <DemoBanner />}
        <AnimatedRoutes />
      </main>
    </div>
  )
}

function App() {
  return (
    <BrowserRouter>
      <Layout />
    </BrowserRouter>
  )
}

export default App
