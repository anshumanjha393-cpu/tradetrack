import {
  ArrowRight,
  ArrowLeftRight,
  BarChart3,
  LayoutDashboard,
  PiggyBank,
  PieChart,
  Target,
  Wallet,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { useDemoData } from '@/lib/demo-data-context'
import { useCurrencyFormatter } from '@/lib/use-currency-formatter'

const features = [
  {
    title: 'Dashboard',
    description: 'Net worth, monthly activity, and your latest transactions.',
    href: '/',
    icon: LayoutDashboard,
    metric: (data: ReturnType<typeof useDemoData>, money: (n: number, options?: { compact?: boolean }) => string) => money(data.summary.netWorth, { compact: true }),
    label: 'Net worth',
  },
  {
    title: 'Accounts',
    description: 'See balances across checking, savings, and credit accounts.',
    href: '/accounts',
    icon: Wallet,
    metric: (data: ReturnType<typeof useDemoData>) => `${data.accounts.length} accounts`,
    label: 'Connected',
  },
  {
    title: 'Transactions',
    description: 'Review income and spending with categories and filters.',
    href: '/transactions',
    icon: ArrowLeftRight,
    metric: (data: ReturnType<typeof useDemoData>) => `${data.transactions.length} entries`,
    label: 'Sample activity',
  },
  {
    title: 'Portfolio',
    description: 'Explore holdings, performance, and simulated price refresh.',
    href: '/portfolio',
    icon: PieChart,
    metric: (data: ReturnType<typeof useDemoData>, money: (n: number, options?: { compact?: boolean }) => string) => money(data.summary.portfolioValue, { compact: true }),
    label: 'Portfolio value',
  },
  {
    title: 'Reports',
    description: 'Visualize income, expenses, and how cash moves.',
    href: '/reports',
    icon: BarChart3,
    metric: (data: ReturnType<typeof useDemoData>, money: (n: number, options?: { compact?: boolean }) => string) => money(data.summary.monthlyIncome, { compact: true }),
    label: 'Income tracked',
  },
  {
    title: 'Budgets',
    description: 'Set category limits and follow your monthly progress.',
    href: '/budgets',
    icon: PiggyBank,
    metric: (data: ReturnType<typeof useDemoData>) => `${data.budgets.filter((budget) => new Date(budget.month).getMonth() === new Date().getMonth()).length} budgets`,
    label: 'This month',
  },
  {
    title: 'Goals',
    description: 'Track savings targets and see what you need each month.',
    href: '/goals',
    icon: Target,
    metric: (data: ReturnType<typeof useDemoData>) => `${data.goals.length} goals`,
    label: 'In progress',
  },
]

export function DemoFeatureOverview() {
  const data = useDemoData()
  const formatCurrency = useCurrencyFormatter()

  return (
    <section aria-labelledby="demo-features-title" className="flex flex-col gap-4 sm:gap-5">
      <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-[10px] uppercase tracking-[0.22em] text-primary sm:text-xs">Explore TradeTrack</p>
          <h2 id="demo-features-title" className="mt-1 font-heading text-xl font-semibold text-foreground sm:text-2xl">
            Every tool, ready to try
          </h2>
        </div>
        <p className="max-w-xl text-xs leading-relaxed text-muted-foreground sm:text-sm">
          Open any section to explore its charts, controls, and sample data. Demo changes stay in this browser session.
        </p>
      </div>

      <div className="grid min-w-0 grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 xl:grid-cols-3">
        {features.map((feature) => {
          const Icon = feature.icon
          return (
            <Link
              key={feature.title}
              to={feature.href}
              className="group glass flex min-w-0 items-start gap-3 rounded-2xl p-4 transition duration-200 hover:-translate-y-0.5 hover:border-primary/35 hover:shadow-lg hover:shadow-primary/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary sm:gap-4 sm:p-5"
            >
              <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary sm:size-11">
                <Icon className="size-5" strokeWidth={1.8} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="flex items-center justify-between gap-2">
                  <span className="font-heading text-sm font-semibold text-foreground sm:text-base">{feature.title}</span>
                  <ArrowRight className="size-4 shrink-0 text-muted-foreground transition group-hover:translate-x-0.5 group-hover:text-primary" />
                </span>
                <span className="mt-1 block text-xs leading-relaxed text-muted-foreground sm:text-sm">{feature.description}</span>
                <span className="mt-3 flex flex-wrap items-baseline gap-x-2 gap-y-0.5 border-t border-border/70 pt-3">
                  <span className="font-heading text-base font-semibold text-foreground sm:text-lg">
                    {feature.metric(data, formatCurrency)}
                  </span>
                  <span className="text-[10px] uppercase tracking-wide text-muted-foreground sm:text-xs">{feature.label}</span>
                </span>
              </span>
            </Link>
          )
        })}
      </div>
    </section>
  )
}
