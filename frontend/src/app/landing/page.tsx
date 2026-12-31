import { useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'motion/react'
import {
  ArrowRight,
  ArrowUpRight,
  Wallet,
  ArrowLeftRight,
  PieChart,
  BarChart3,
  PiggyBank,
  Target,
  Sparkles,
  Sun,
  Moon,
  ShieldCheck,
  Smartphone,
  Globe2,
} from 'lucide-react'
import { useAuth } from '@/lib/auth-context'
import { useTheme } from '@/lib/theme-context'
import { useCurrency } from '@/lib/currency-context'
import { useCurrencyFormatter } from '@/lib/use-currency-formatter'
import { PerformanceChart } from '@/components/chart/performance-chart'
import { CategoryIcon } from '@/components/category-icon'
import { type Category } from '@/lib/data'
import { cn } from '@/lib/utils'

const previewTransactions: { name: string; category: Category; date: string; amount: number }[] = [
  { name: 'Acme Corp Payroll', category: 'Income', date: 'Today', amount: 8200 },
  { name: 'Maple Street Mortgage', category: 'Housing', date: 'Yesterday', amount: -2850 },
  { name: 'Vanguard Auto-Invest', category: 'Investments', date: '2d ago', amount: -2200 },
  { name: 'Whole Foods Market', category: 'Food', date: '3d ago', amount: -184.32 },
]

const previewBudgets = [
  { name: 'Housing', spent: 2850, limit: 3200, pct: 89 },
  { name: 'Food', spent: 513, limit: 650, pct: 79 },
  { name: 'Transport', spent: 581, limit: 650, pct: 89 },
  { name: 'Health', spent: 660, limit: 800, pct: 82 },
]

const features = [
  {
    icon: Wallet,
    title: 'Unified Accounts',
    description: 'Checking, high-yield savings, brokerages, retirement, and credit cards — rolled into one real-time net worth.',
  },
  {
    icon: ArrowLeftRight,
    title: 'Effortless Activity',
    description: 'Search, filter by category or date, and log expenses or income in seconds with instant mobile support.',
  },
  {
    icon: PieChart,
    title: 'Live Portfolio',
    description: 'Track holdings, cost basis, unrealized P&L, and position weights with live or cached market pricing.',
  },
  {
    icon: BarChart3,
    title: 'Cash Flow Clarity',
    description: 'Visualize exactly where every paycheck goes with interactive Sankey flow diagrams and monthly comparisons.',
  },
  {
    icon: PiggyBank,
    title: 'Smart Budgets',
    description: 'Set monthly category limits with instant overspend alerts and progress bars that keep your goals on track.',
  },
  {
    icon: Target,
    title: 'Milestone Goals',
    description: 'Emergency funds, dream homes, and early retirement — see exact monthly contributions needed to hit every target.',
  },
]

export function DemoEntryPage() {
  const { enterDemo } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    enterDemo()
    navigate('/', { replace: true })
  }, [enterDemo, navigate])

  return (
    <div className="flex min-h-svh items-center justify-center bg-background">
      <div className="flex flex-col items-center gap-3">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-primary border-t-transparent" />
        <p className="text-sm text-muted-foreground">Launching interactive demo...</p>
      </div>
    </div>
  )
}

export default function LandingPage() {
  const { enterDemo } = useAuth()
  const { theme, toggleTheme } = useTheme()
  const { currency, setCurrency } = useCurrency()
  const formatCurrency = useCurrencyFormatter()
  const navigate = useNavigate()

  const handleLaunchDemo = () => {
    enterDemo()
    navigate('/')
  }

  return (
    <div className="relative min-h-svh overflow-x-clip bg-background text-foreground">
      {/* Ambient background glow */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute -top-40 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-primary/12 blur-[120px]" />
        <div className="absolute bottom-0 right-0 h-[360px] w-[360px] rounded-full bg-primary/8 blur-[120px]" />
      </div>

      {/* Navbar */}
      <header className="sticky top-0 z-40 border-b border-border/70 bg-background/80 backdrop-blur-xl">
          <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-2 px-3 sm:gap-3 sm:px-6 lg:px-10">
          <Link to="/" className="flex shrink-0 items-center gap-2.5">
            <span className="flex size-9 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm shadow-primary/30">
              <span className="font-heading text-lg font-bold">T</span>
            </span>
            <span className="font-heading text-lg font-semibold tracking-tight text-foreground sm:text-xl">
              TradeTrack
            </span>
          </Link>

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-3">
            {/* Currency Switcher */}
            <div className="hidden h-9 items-center gap-0.5 rounded-xl border border-border bg-card/60 p-0.5 sm:flex">
              {(['USD', 'INR'] as const).map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setCurrency(c)}
                  className={cn(
                    'flex h-7 items-center justify-center rounded-lg px-2.5 text-xs font-semibold transition-colors',
                    currency === c
                      ? 'bg-primary text-primary-foreground'
                      : 'text-muted-foreground hover:text-foreground',
                  )}
                >
                  {c === 'USD' ? '$ USD' : '₹ INR'}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              className="flex size-9 items-center justify-center rounded-xl border border-border bg-card/60 text-foreground transition-colors hover:bg-secondary"
            >
              {theme === 'dark' ? <Sun className="size-4" /> : <Moon className="size-4" />}
            </button>

            <Link
              to="/auth"
              className="inline-flex h-9 items-center rounded-xl border border-border bg-card/60 px-3 text-xs font-semibold text-foreground transition-colors hover:bg-secondary sm:px-4 sm:text-sm"
            >
              Sign in
            </Link>

            <button
              type="button"
              onClick={handleLaunchDemo}
              className="inline-flex h-9 items-center gap-1.5 rounded-xl bg-primary px-2.5 text-xs font-semibold text-primary-foreground shadow-md shadow-primary/25 transition-colors hover:bg-primary/90 sm:px-4 sm:text-sm"
            >
              <Sparkles className="size-3.5" />
              <span className="sm:hidden">Demo</span>
              <span className="hidden sm:inline">Live Demo</span>
            </button>
          </div>
        </div>
      </header>

      <main className="relative z-10 w-full min-w-0">
        {/* Hero */}
        <section className="mx-auto max-w-6xl px-4 pb-12 pt-12 text-center sm:px-6 sm:pb-16 sm:pt-20 lg:px-10 lg:pt-24">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="mx-auto inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-3.5 py-1.5 text-xs font-medium text-primary"
          >
            <Sparkles className="size-3.5" />
            Interactive demo available — no sign-up required
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.06 }}
            className="mx-auto mt-6 max-w-4xl text-balance font-heading text-4xl font-extrabold leading-[1.08] tracking-tight text-foreground sm:text-5xl md:text-6xl lg:text-7xl"
          >
            A calm, complete view of{' '}
            <span className="text-primary">your wealth.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.12 }}
            className="mx-auto mt-5 max-w-2xl text-pretty text-sm leading-relaxed text-muted-foreground sm:text-base md:text-lg"
          >
            Track net worth, accounts, investments, cash flow, budgets, and savings goals in one fast, beautifully crafted dashboard — designed equally for desktop and mobile.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.18 }}
            className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center"
          >
            <button
              type="button"
              onClick={handleLaunchDemo}
              className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-primary px-6 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:bg-primary/90 active:scale-[0.98] sm:px-7 sm:text-base"
            >
              <Sparkles className="size-4" />
              Explore Live Demo
              <ArrowRight className="size-4" />
            </button>
            <Link
              to="/auth?mode=signup"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-border bg-card px-6 text-sm font-semibold text-foreground transition-colors hover:bg-secondary sm:px-7 sm:text-base"
            >
              Create Free Account
            </Link>
          </motion.div>

          {/* Trust micro-row */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-muted-foreground sm:text-sm">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="size-4 text-success" />
              Instant demo, zero login
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Smartphone className="size-4 text-primary" />
              Mobile-first experience
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Globe2 className="size-4 text-primary" />
              USD &amp; INR support
            </span>
          </div>
        </section>

        {/* Live Interactive Preview */}
        <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6 sm:pb-24 lg:px-10">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="glass overflow-hidden rounded-2xl border border-border/90 p-3 shadow-2xl shadow-black/20 sm:rounded-3xl sm:p-6 md:p-8"
          >
            {/* Preview Window Chrome */}
            <div className="mb-4 flex items-center justify-between gap-3 border-b border-border pb-3 sm:mb-6 sm:pb-4">
              <div className="flex items-center gap-2">
                <span className="size-2.5 rounded-full bg-destructive/70 sm:size-3" />
                <span className="size-2.5 rounded-full bg-amber-500/70 sm:size-3" />
                <span className="size-2.5 rounded-full bg-success/70 sm:size-3" />
                <span className="ml-2 text-xs font-medium text-muted-foreground">
                  TradeTrack · Live Preview
                </span>
              </div>
              <button
                type="button"
                onClick={handleLaunchDemo}
                className="inline-flex items-center gap-1 text-xs font-semibold text-primary transition-opacity hover:opacity-80 sm:text-sm"
              >
                Open full demo
                <ArrowUpRight className="size-3.5" />
              </button>
            </div>

            {/* Preview Net Worth + Chart */}
            <div className="grid gap-4 sm:gap-6 lg:grid-cols-3">
              <div className="glass rounded-xl p-4 sm:p-6 lg:col-span-2">
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground sm:text-xs">
                      Total Net Worth
                    </p>
                    <div className="mt-2 flex flex-wrap items-center gap-2.5">
                      <p className="font-heading text-2xl font-bold tracking-tight text-foreground sm:text-4xl">
                        {formatCurrency(1284750)}
                      </p>
                      <span className="inline-flex items-center gap-0.5 rounded-full bg-success/15 px-2.5 py-0.5 text-xs font-semibold text-success">
                        <ArrowUpRight className="size-3" />
                        +8.4%
                      </span>
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-4 sm:gap-6">
                    <div>
                      <p className="text-[10px] uppercase tracking-wider text-muted-foreground">Income</p>
                      <p className="mt-0.5 font-heading text-sm font-semibold text-foreground sm:text-base">
                        {formatCurrency(12882, { compact: true })}
                      </p>
                    </div>
                    <div>
                      <p className="text-[10px] uppercase tracking-wider text-muted-foreground">Expenses</p>
                      <p className="mt-0.5 font-heading text-sm font-semibold text-foreground sm:text-base">
                        {formatCurrency(7990, { compact: true })}
                      </p>
                    </div>
                    <div>
                      <p className="text-[10px] uppercase tracking-wider text-muted-foreground">Savings</p>
                      <p className="mt-0.5 font-heading text-sm font-semibold text-success sm:text-base">
                        38.0%
                      </p>
                    </div>
                  </div>
                </div>
                <div className="mt-5 h-[200px] sm:h-[240px]">
                  <PerformanceChart />
                </div>
              </div>

              {/* Mini Side Panel: Recent Activity */}
              <div className="glass flex flex-col justify-between rounded-xl p-4 sm:p-6">
                <div>
                  <div className="mb-3 flex items-center justify-between">
                    <h3 className="font-heading text-sm font-semibold text-foreground sm:text-base">
                      Recent Activity
                    </h3>
                    <span className="text-[10px] uppercase tracking-wider text-muted-foreground">
                      Sample
                    </span>
                  </div>
                  <ul className="divide-y divide-border">
                    {previewTransactions.map((tx) => (
                      <li key={tx.name} className="flex items-center gap-3 py-2.5">
                        <span className="flex size-8 shrink-0 items-center justify-center rounded-xl bg-secondary text-muted-foreground">
                          <CategoryIcon category={tx.category} className="size-4" />
                        </span>
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-xs font-medium text-foreground sm:text-sm">
                            {tx.name}
                          </p>
                          <p className="text-[10px] text-muted-foreground">{tx.date}</p>
                        </div>
                        <span
                          className={cn(
                            'shrink-0 text-xs font-semibold tabular-nums sm:text-sm',
                            tx.amount > 0 ? 'text-success' : 'text-foreground',
                          )}
                        >
                          {formatCurrency(tx.amount, { sign: tx.amount > 0 })}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Mini Budget Preview */}
                <div className="mt-4 border-t border-border pt-4">
                  <p className="mb-2.5 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                    Budget Health
                  </p>
                  <div className="grid grid-cols-2 gap-3">
                    {previewBudgets.map((b) => (
                      <div key={b.name}>
                        <div className="mb-1 flex items-center justify-between text-[11px]">
                          <span className="font-medium text-foreground">{b.name}</span>
                          <span className="tabular-nums text-muted-foreground">{b.pct}%</span>
                        </div>
                        <div className="h-1.5 w-full overflow-hidden rounded-full bg-secondary">
                          <div
                            className="h-full rounded-full bg-primary"
                            style={{ width: `${b.pct}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </section>

        {/* Feature Grid */}
        <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6 sm:pb-24 lg:px-10">
          <div className="mx-auto mb-10 max-w-2xl text-center sm:mb-14">
            <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-primary sm:text-xs">
              Everything in one place
            </p>
            <h2 className="mt-3 text-balance font-heading text-2xl font-bold tracking-tight text-foreground sm:text-3xl md:text-4xl">
              Built for clarity, not clutter
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
              Every module in TradeTrack works together so you always know where you stand and where your money is going next.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
            {features.map((f, i) => {
              const Icon = f.icon
              return (
                <motion.div
                  key={f.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '0px' }}
                  transition={{ duration: 0.4, delay: i * 0.05 }}
                  className="glass group rounded-2xl p-6 transition-colors hover:border-primary/30"
                >
                  <div className="flex size-11 items-center justify-center rounded-2xl bg-primary/10 text-primary transition-transform group-hover:scale-105">
                    <Icon className="size-5" strokeWidth={1.85} />
                  </div>
                  <h3 className="mt-4 font-heading text-lg font-semibold text-foreground">
                    {f.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {f.description}
                  </p>
                </motion.div>
              )
            })}
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6 sm:pb-24 lg:px-10">
          <div className="glass relative overflow-hidden rounded-3xl border border-primary/20 px-6 py-12 text-center sm:px-12 sm:py-16">
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-transparent" aria-hidden="true" />
            <div className="relative z-10 mx-auto max-w-xl">
              <h2 className="text-balance font-heading text-2xl font-bold tracking-tight text-foreground sm:text-3xl md:text-4xl">
                Ready to see it in action?
              </h2>
              <p className="mt-3 text-sm text-muted-foreground sm:text-base">
                Jump straight into a fully interactive sample workspace — add accounts, log transactions, test budgets, and explore your cash flow.
              </p>
              <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={handleLaunchDemo}
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-primary px-6 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-colors hover:bg-primary/90 sm:text-base"
                >
                  <Sparkles className="size-4" />
                  Launch Interactive Demo
                </button>
                <Link
                  to="/auth?mode=signup"
                  className="inline-flex h-12 items-center justify-center rounded-xl border border-border bg-card px-6 text-sm font-semibold text-foreground transition-colors hover:bg-secondary sm:text-base"
                >
                  Create Free Account
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="relative z-10 border-t border-border/70 py-6">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 text-xs text-muted-foreground sm:flex-row sm:px-6 lg:px-10">
          <p className="font-medium text-foreground">TradeTrack</p>
          <p>Modern wealth tracking for desktop &amp; mobile.</p>
        </div>
      </footer>
    </div>
  )
}
