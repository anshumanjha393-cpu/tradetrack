import { useState, useCallback } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'motion/react'
import { useAuth } from '@/lib/auth-context'
import { useCurrency } from '@/lib/currency-context'
import { useTheme } from '@/lib/theme-context'
import {
  LayoutDashboard,
  Wallet,
  ArrowLeftRight,
  PieChart,
  FileText,
  PiggyBank,
  Target,
  Menu,
  X,
  LogOut,
  LogIn,
  DollarSign,
  Sun,
  Moon,
  Sparkles,
} from 'lucide-react'
import { cn } from '@/lib/utils'

const navItems = [
  { label: 'Dashboard', href: '/', icon: LayoutDashboard },
  { label: 'Accounts', href: '/accounts', icon: Wallet },
  { label: 'Transactions', href: '/transactions', icon: ArrowLeftRight },
  { label: 'Portfolio', href: '/portfolio', icon: PieChart },
  { label: 'Reports', href: '/reports', icon: FileText },
  { label: 'Budgets', href: '/budgets', icon: PiggyBank },
  { label: 'Goals', href: '/goals', icon: Target },
]

const bottomNavItems = [
  { label: 'Home', href: '/', icon: LayoutDashboard },
  { label: 'Accounts', href: '/accounts', icon: Wallet },
  { label: 'Activity', href: '/transactions', icon: ArrowLeftRight },
  { label: 'Portfolio', href: '/portfolio', icon: PieChart },
]

function NavLinks({ onNavigate }: { onNavigate?: () => void }) {
  const location = useLocation()

  return (
    <nav className="flex flex-col gap-1" aria-label="Primary">
      {navItems.map((item) => {
        const Icon = item.icon
        const isActive =
          item.href !== '/'
            ? location.pathname === item.href
            : ['/', '/demo', '/auth/demo'].includes(location.pathname)

        return (
          <Link
            key={item.href}
            to={item.href}
            onClick={onNavigate}
            aria-current={isActive ? 'page' : undefined}
            className={cn(
              'group relative flex items-center gap-3 rounded-2xl px-4 py-3 text-sm transition-colors',
              'text-sidebar-foreground hover:bg-sidebar-accent/50 hover:text-sidebar-accent-foreground',
              isActive && 'bg-sidebar-accent/60 text-sidebar-accent-foreground',
            )}
          >
            <span
              className={cn(
                'absolute left-0 top-1/2 h-6 w-1 -translate-y-1/2 rounded-r-full bg-primary transition-opacity',
                isActive ? 'opacity-100' : 'opacity-0',
              )}
              aria-hidden="true"
            />
            <Icon className="size-5 shrink-0" strokeWidth={1.75} />
            <span className="font-medium">{item.label}</span>
          </Link>
        )
      })}
    </nav>
  )
}

export function Sidebar() {
  const [open, setOpen] = useState(false)
  const location = useLocation()
  const { isDemo } = useAuth()

  const closeDrawer = useCallback(() => setOpen(false), [])

  return (
    <>
      {/* Mobile top bar - full width sticky header */}
      <header
        className={cn(
          'sticky top-0 z-40 flex h-[57px] w-full shrink-0 items-center justify-between border-b border-sidebar-border bg-background/85 px-3 backdrop-blur-xl sm:px-5 lg:hidden',
        )}
      >
        <div className="flex min-w-0 items-center gap-2.5">
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-drawer"
            className="flex size-9 shrink-0 items-center justify-center rounded-xl border border-border bg-card/50 text-foreground transition-colors active:scale-95"
          >
            {open ? <X className="size-4" /> : <Menu className="size-4" />}
          </button>
          <Brand showWordmarkOnSm />
          {isDemo && (
            <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-primary/15 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-primary sm:hidden">
              <Sparkles className="size-2.5" />
              Demo
            </span>
          )}
        </div>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <ThemeToggle compact />
          <MobileCurrencyToggle />
          <UserAvatar />
        </div>
      </header>

      {/* Mobile bottom tab bar */}
      <nav
        aria-label="Mobile quick navigation"
        className="pb-safe fixed inset-x-0 bottom-0 z-40 border-t border-sidebar-border bg-background/90 backdrop-blur-xl lg:hidden"
      >
        <div className="grid h-16 grid-cols-5 items-center px-1">
          {bottomNavItems.map((item) => {
            const Icon = item.icon
            const isActive =
              item.href !== '/'
                ? location.pathname === item.href
                : ['/', '/demo', '/auth/demo'].includes(location.pathname)
            return (
              <Link
                key={item.href}
                to={item.href}
                aria-current={isActive ? 'page' : undefined}
                className={cn(
                  'relative flex h-full flex-col items-center justify-center gap-1 text-[10px] font-medium transition-colors',
                  isActive ? 'text-primary' : 'text-muted-foreground hover:text-foreground',
                )}
              >
                {isActive && (
                  <motion.span
                    layoutId="mobile-tab-indicator"
                    className="absolute top-0 h-0.5 w-8 rounded-full bg-primary"
                    transition={{ type: 'spring', stiffness: 450, damping: 35 }}
                  />
                )}
                <Icon className="size-5" strokeWidth={isActive ? 2.2 : 1.75} />
                <span className="truncate">{item.label}</span>
              </Link>
            )
          })}
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="More pages"
            className={cn(
              'relative flex h-full flex-col items-center justify-center gap-1 text-[10px] font-medium transition-colors',
              ['/reports', '/budgets', '/goals'].includes(location.pathname)
                ? 'text-primary'
                : 'text-muted-foreground hover:text-foreground',
            )}
          >
            <Menu className="size-5" strokeWidth={1.75} />
            <span>More</span>
          </button>
        </div>
      </nav>

      {/* Mobile drawer with Framer Motion */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm lg:hidden"
              onClick={closeDrawer}
              aria-hidden="true"
            />
            <motion.aside
              id="mobile-drawer"
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className="fixed left-0 top-0 z-50 flex h-full w-72 max-w-[85vw] flex-col border-r border-sidebar-border bg-sidebar p-6 lg:hidden"
            >
              <div className="mb-6 flex items-center justify-between">
                <Brand />
                <button
                  type="button"
                  onClick={closeDrawer}
                  className="flex size-9 items-center justify-center rounded-xl text-muted-foreground transition-colors hover:bg-sidebar-accent hover:text-foreground"
                  aria-label="Close menu"
                >
                  <X className="size-5" />
                </button>
              </div>
              <NavLinks onNavigate={closeDrawer} />
              <div className="mt-auto pt-4">
                <Profile onNavigate={closeDrawer} />
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Desktop sidebar */}
      <aside className="sticky top-0 hidden h-svh w-64 shrink-0 flex-col gap-10 border-r border-sidebar-border bg-sidebar p-6 xl:w-72 xl:p-7 lg:flex">
        <div className="flex items-center justify-between gap-2">
          <Brand />
          {isDemo && (
            <span className="inline-flex items-center gap-1 rounded-full bg-primary/15 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-primary">
              <Sparkles className="size-2.5" />
              Demo
            </span>
          )}
        </div>
        <NavLinks />
        <div className="mt-auto">
          <Profile />
        </div>
      </aside>
    </>
  )
}

function ThemeToggle({ compact = false }: { compact?: boolean }) {
  const { theme, toggleTheme } = useTheme()
  const isDark = theme === 'dark'

  if (compact) {
    return (
      <button
        type="button"
        onClick={toggleTheme}
        aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
        className="flex size-9 shrink-0 items-center justify-center rounded-xl border border-border bg-card/50 text-foreground transition-colors hover:bg-secondary active:scale-95"
      >
        {isDark ? <Sun className="size-4" /> : <Moon className="size-4" />}
      </button>
    )
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      className="flex w-full items-center gap-3 rounded-xl px-4 py-2.5 text-sm text-sidebar-foreground transition-colors hover:bg-sidebar-accent/50 hover:text-sidebar-accent-foreground"
    >
      {isDark ? <Sun className="size-4" /> : <Moon className="size-4" />}
      <span>{isDark ? 'Light mode' : 'Dark mode'}</span>
    </button>
  )
}

function MobileCurrencyToggle() {
  const { currency, setCurrency } = useCurrency()

  return (
    <div className="flex h-9 shrink-0 items-center gap-0.5 rounded-xl border border-border bg-card/50 p-0.5">
      {(['USD', 'INR'] as const).map((c) => (
        <button
          key={c}
          type="button"
          onClick={() => setCurrency(c)}
          aria-label={`Switch currency to ${c}`}
          className={cn(
            'flex h-7 min-w-[28px] items-center justify-center rounded-lg px-2 text-xs font-semibold transition-colors',
            currency === c
              ? 'bg-primary text-primary-foreground'
              : 'text-muted-foreground hover:text-foreground',
          )}
        >
          {c === 'USD' ? '$' : '₹'}
        </button>
      ))}
    </div>
  )
}

function UserAvatar() {
  const { user, isDemo } = useAuth()
  const initials = user?.name
    ? user.name.split(' ').map((n) => n[0]).join('').toUpperCase().slice(0, 2)
    : '??'

  return (
    <span
      title={isDemo ? `${user?.name} (Demo)` : user?.name}
      className="flex size-9 shrink-0 items-center justify-center rounded-full bg-primary/15 text-xs font-bold text-primary"
    >
      {initials}
    </span>
  )
}

function Brand({ compact, showWordmarkOnSm }: { compact?: boolean; showWordmarkOnSm?: boolean }) {
  return (
    <Link to="/" className="flex shrink-0 items-center gap-2.5">
      <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm shadow-primary/25">
        <span className="font-heading text-lg font-bold">T</span>
      </span>
      {!compact && (
        <span
          className={cn(
            'font-heading text-lg font-semibold tracking-tight text-foreground sm:text-xl',
            showWordmarkOnSm && 'hidden sm:inline',
          )}
        >
          TradeTrack
        </span>
      )}
    </Link>
  )
}

function Profile({ onNavigate }: { onNavigate?: () => void }) {
  const { user, logout, isDemo, exitDemo } = useAuth()
  const { currency, setCurrency } = useCurrency()
  const navigate = useNavigate()
  const [showMenu, setShowMenu] = useState(false)

  const handleLogout = () => {
    if (isDemo) {
      exitDemo()
      navigate('/auth?mode=signup')
    } else {
      logout()
      navigate('/auth')
    }
    onNavigate?.()
  }

  const initials = user?.name
    ? user.name.split(' ').map((n) => n[0]).join('').toUpperCase().slice(0, 2)
    : '??'

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setShowMenu((v) => !v)}
        aria-expanded={showMenu}
        aria-haspopup="menu"
        className="flex w-full items-center gap-3 rounded-2xl border border-sidebar-border bg-sidebar-accent/40 p-3 transition-colors hover:bg-sidebar-accent/60"
      >
        <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-primary/20 text-sm font-semibold text-primary">
          {initials}
        </span>
        <div className="min-w-0 flex-1 text-left">
          <p className="truncate text-sm font-medium text-sidebar-accent-foreground">
            {user?.name || 'User'}
          </p>
          <p className="truncate text-xs text-sidebar-foreground">
            {isDemo ? 'Demo workspace' : user?.email || ''}
          </p>
        </div>
      </button>

      {showMenu && (
        <div role="menu" className="absolute bottom-full z-50 mb-2 w-full rounded-2xl border border-sidebar-border bg-sidebar p-1.5 shadow-xl">
          <div className="mb-1 px-3 py-2">
            <div className="mb-2 flex items-center gap-2 text-xs text-sidebar-foreground">
              <DollarSign className="size-3" />
              <span>Currency</span>
            </div>
            <div className="flex gap-1">
              {(['USD', 'INR'] as const).map((c) => (
                <button
                  key={c}
                  type="button"
                  role="menuitem"
                  onClick={() => setCurrency(c)}
                  className={cn(
                    'flex-1 rounded-lg px-2 py-1.5 text-xs font-medium transition-colors',
                    currency === c
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-sidebar-accent text-sidebar-foreground hover:text-sidebar-accent-foreground',
                  )}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          <ThemeToggle />

          <button
            type="button"
            role="menuitem"
            onClick={handleLogout}
            className={cn(
              'flex w-full items-center gap-3 rounded-xl px-4 py-2.5 text-sm transition-colors hover:bg-sidebar-accent/50',
              isDemo ? 'text-primary' : 'text-sidebar-foreground hover:text-destructive',
            )}
          >
            {isDemo ? <LogIn className="size-4" /> : <LogOut className="size-4" />}
            <span>{isDemo ? 'Create free account' : 'Sign out'}</span>
          </button>
        </div>
      )}
    </div>
  )
}
export default Sidebar
