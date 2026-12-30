import { performance, incomeVsExpense } from './data'

export interface DemoAccount {
  id: string
  name: string
  type: string
  balance: string
}

export interface DemoTransaction {
  id: string
  accountId: string
  description: string
  amount: string
  date: string
  categoryId: string | null
  category: { name: string; type: 'income' | 'expense' } | null
  account?: { name: string }
}

export interface DemoHolding {
  id: string
  ticker: string
  name: string
  quantity: string
  costBasis: string
  lastPrice: string
  lastFetched: string
  priceSource: 'live' | 'cached' | 'error'
}

export interface DemoBudget {
  id: string
  monthlyLimit: string
  month: string
  category: { id: string; name: string }
}

export interface DemoGoal {
  id: string
  name: string
  targetAmount: string
  currentAmount: string
  targetDate: string
  icon: string | null
}

export interface DemoCashflow {
  nodes: { name: string }[]
  links: { source: number; target: number; value: number }[]
  totalIncome: number
}

export interface DemoSummary {
  netWorth: number
  monthlyIncome: number
  monthlyExpenses: number
  netSavings: number
  portfolioValue: number
  portfolioPnL: number
}

export const DEMO_USER = {
  id: 'demo-user',
  name: 'Alex Morgan',
  email: 'demo@tradetrack.app',
}

function isoDaysAgo(daysAgo: number): string {
  const d = new Date()
  d.setDate(Math.max(1, d.getDate() - daysAgo))
  return d.toISOString().slice(0, 10)
}

function monthIso(offsetMonths = 0): string {
  const d = new Date()
  d.setDate(1)
  d.setMonth(d.getMonth() + offsetMonths)
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  return `${y}-${m}-01`
}

function futureMonthIso(monthsAhead: number): string {
  const d = new Date()
  d.setDate(15)
  d.setMonth(d.getMonth() + monthsAhead)
  return d.toISOString().slice(0, 10)
}

function minutesAgoIso(minutes: number): string {
  return new Date(Date.now() - minutes * 60_000).toISOString()
}

export function createInitialDemoAccounts(): DemoAccount[] {
  return [
    { id: 'acc-checking', name: 'Mercury Checking', type: 'checking', balance: '24850.00' },
    { id: 'acc-savings', name: 'High-Yield Savings', type: 'savings', balance: '59350.00' },
    { id: 'acc-brokerage', name: 'Fidelity Brokerage', type: 'brokerage', balance: '312400.00' },
    { id: 'acc-retirement', name: 'Vanguard 401(k)', type: 'retirement', balance: '650000.00' },
    { id: 'acc-credit', name: 'Sapphire Reserve', type: 'credit', balance: '-3420.00' },
  ]
}

export function createInitialDemoHoldings(): DemoHolding[] {
  return [
    {
      id: 'h-vti',
      ticker: 'VTI',
      name: 'Vanguard Total Market ETF',
      quantity: '540',
      costBasis: '210.10',
      lastPrice: '287.40',
      lastFetched: minutesAgoIso(3),
      priceSource: 'live',
    },
    {
      id: 'h-aapl',
      ticker: 'AAPL',
      name: 'Apple Inc.',
      quantity: '320',
      costBasis: '142.50',
      lastPrice: '214.30',
      lastFetched: minutesAgoIso(3),
      priceSource: 'live',
    },
    {
      id: 'h-msft',
      ticker: 'MSFT',
      name: 'Microsoft Corp.',
      quantity: '180',
      costBasis: '268.40',
      lastPrice: '441.60',
      lastFetched: minutesAgoIso(4),
      priceSource: 'live',
    },
    {
      id: 'h-amzn',
      ticker: 'AMZN',
      name: 'Amazon.com Inc.',
      quantity: '210',
      costBasis: '132.70',
      lastPrice: '201.80',
      lastFetched: minutesAgoIso(4),
      priceSource: 'live',
    },
    {
      id: 'h-googl',
      ticker: 'GOOGL',
      name: 'Alphabet Inc.',
      quantity: '160',
      costBasis: '128.40',
      lastPrice: '178.90',
      lastFetched: minutesAgoIso(5),
      priceSource: 'live',
    },
    {
      id: 'h-nvda',
      ticker: 'NVDA',
      name: 'NVIDIA Corp.',
      quantity: '140',
      costBasis: '98.20',
      lastPrice: '128.70',
      lastFetched: minutesAgoIso(5),
      priceSource: 'live',
    },
    {
      id: 'h-jpm',
      ticker: 'JPM',
      name: 'JPMorgan Chase',
      quantity: '120',
      costBasis: '154.20',
      lastPrice: '201.50',
      lastFetched: minutesAgoIso(6),
      priceSource: 'live',
    },
    {
      id: 'h-tsla',
      ticker: 'TSLA',
      name: 'Tesla Inc.',
      quantity: '90',
      costBasis: '248.90',
      lastPrice: '196.30',
      lastFetched: minutesAgoIso(6),
      priceSource: 'live',
    },
  ]
}

export function createInitialDemoTransactions(): DemoTransaction[] {
  return [
    {
      id: 'tx-1',
      accountId: 'acc-checking',
      description: 'Acme Corp Payroll',
      amount: '8200.00',
      date: isoDaysAgo(1),
      categoryId: 'Income',
      category: { name: 'Income', type: 'income' },
      account: { name: 'Mercury Checking' },
    },
    {
      id: 'tx-2',
      accountId: 'acc-checking',
      description: 'Maple Street Mortgage',
      amount: '-2850.00',
      date: isoDaysAgo(2),
      categoryId: 'Housing',
      category: { name: 'Housing', type: 'expense' },
      account: { name: 'Mercury Checking' },
    },
    {
      id: 'tx-3',
      accountId: 'acc-brokerage',
      description: 'Vanguard Auto-Invest',
      amount: '-2200.00',
      date: isoDaysAgo(3),
      categoryId: 'Investments',
      category: { name: 'Investments', type: 'expense' },
      account: { name: 'Fidelity Brokerage' },
    },
    {
      id: 'tx-4',
      accountId: 'acc-credit',
      description: 'Whole Foods Market',
      amount: '-184.32',
      date: isoDaysAgo(4),
      categoryId: 'Food',
      category: { name: 'Food', type: 'expense' },
      account: { name: 'Sapphire Reserve' },
    },
    {
      id: 'tx-5',
      accountId: 'acc-checking',
      description: 'Design Advisory Retainer',
      amount: '2400.00',
      date: isoDaysAgo(5),
      categoryId: 'Income',
      category: { name: 'Income', type: 'income' },
      account: { name: 'Mercury Checking' },
    },
    {
      id: 'tx-6',
      accountId: 'acc-credit',
      description: 'Apple Store — AirPods Max',
      amount: '-549.00',
      date: isoDaysAgo(6),
      categoryId: 'Shopping',
      category: { name: 'Shopping', type: 'expense' },
      account: { name: 'Sapphire Reserve' },
    },
    {
      id: 'tx-7',
      accountId: 'acc-credit',
      description: 'Equinox Membership',
      amount: '-240.00',
      date: isoDaysAgo(7),
      categoryId: 'Health',
      category: { name: 'Health', type: 'expense' },
      account: { name: 'Sapphire Reserve' },
    },
    {
      id: 'tx-8',
      accountId: 'acc-credit',
      description: 'Delta Airlines — SFO to NYC',
      amount: '-486.40',
      date: isoDaysAgo(8),
      categoryId: 'Transport',
      category: { name: 'Transport', type: 'expense' },
      account: { name: 'Sapphire Reserve' },
    },
    {
      id: 'tx-9',
      accountId: 'acc-brokerage',
      description: 'Dividend Payout — VTI',
      amount: '642.18',
      date: isoDaysAgo(9),
      categoryId: 'Income',
      category: { name: 'Income', type: 'income' },
      account: { name: 'Fidelity Brokerage' },
    },
    {
      id: 'tx-10',
      accountId: 'acc-credit',
      description: 'Pacific Gas & Electric',
      amount: '-148.50',
      date: isoDaysAgo(10),
      categoryId: 'Utilities',
      category: { name: 'Utilities', type: 'expense' },
      account: { name: 'Sapphire Reserve' },
    },
    {
      id: 'tx-11',
      accountId: 'acc-credit',
      description: 'Trader Joe’s',
      amount: '-132.80',
      date: isoDaysAgo(11),
      categoryId: 'Food',
      category: { name: 'Food', type: 'expense' },
      account: { name: 'Sapphire Reserve' },
    },
    {
      id: 'tx-12',
      accountId: 'acc-credit',
      description: 'Nordstrom Rack',
      amount: '-318.20',
      date: isoDaysAgo(12),
      categoryId: 'Shopping',
      category: { name: 'Shopping', type: 'expense' },
      account: { name: 'Sapphire Reserve' },
    },
    {
      id: 'tx-13',
      accountId: 'acc-credit',
      description: 'Blue Cross Health Premium',
      amount: '-420.00',
      date: isoDaysAgo(13),
      categoryId: 'Health',
      category: { name: 'Health', type: 'expense' },
      account: { name: 'Sapphire Reserve' },
    },
    {
      id: 'tx-14',
      accountId: 'acc-credit',
      description: 'Sweetgreen & Coffee',
      amount: '-196.40',
      date: isoDaysAgo(14),
      categoryId: 'Food',
      category: { name: 'Food', type: 'expense' },
      account: { name: 'Sapphire Reserve' },
    },
    {
      id: 'tx-15',
      accountId: 'acc-credit',
      description: 'Spotify & Netflix Bundle',
      amount: '-39.98',
      date: isoDaysAgo(15),
      categoryId: 'Entertainment',
      category: { name: 'Entertainment', type: 'expense' },
      account: { name: 'Sapphire Reserve' },
    },
    {
      id: 'tx-16',
      accountId: 'acc-credit',
      description: 'Comcast Fiber Internet',
      amount: '-89.99',
      date: isoDaysAgo(16),
      categoryId: 'Utilities',
      category: { name: 'Utilities', type: 'expense' },
      account: { name: 'Sapphire Reserve' },
    },
    {
      id: 'tx-17',
      accountId: 'acc-credit',
      description: 'AMC Theatres & Dinner',
      amount: '-118.50',
      date: isoDaysAgo(17),
      categoryId: 'Entertainment',
      category: { name: 'Entertainment', type: 'expense' },
      account: { name: 'Sapphire Reserve' },
    },
    {
      id: 'tx-18',
      accountId: 'acc-credit',
      description: 'Uniqlo Essentials',
      amount: '-164.00',
      date: isoDaysAgo(18),
      categoryId: 'Shopping',
      category: { name: 'Shopping', type: 'expense' },
      account: { name: 'Sapphire Reserve' },
    },
    {
      id: 'tx-19',
      accountId: 'acc-checking',
      description: 'Shell Gas & Parking',
      amount: '-94.60',
      date: isoDaysAgo(19),
      categoryId: 'Transport',
      category: { name: 'Transport', type: 'expense' },
      account: { name: 'Mercury Checking' },
    },
    {
      id: 'tx-20',
      accountId: 'acc-checking',
      description: 'Consulting Bonus',
      amount: '1640.00',
      date: isoDaysAgo(20),
      categoryId: 'Income',
      category: { name: 'Income', type: 'income' },
      account: { name: 'Mercury Checking' },
    },
  ]
}

export function createInitialDemoBudgets(): DemoBudget[] {
  const thisMonth = monthIso(0)
  const prevMonth = monthIso(-1)
  return [
    { id: 'b-housing', monthlyLimit: '3200', month: thisMonth, category: { id: 'Housing', name: 'Housing' } },
    { id: 'b-food', monthlyLimit: '650', month: thisMonth, category: { id: 'Food', name: 'Food' } },
    { id: 'b-shopping', monthlyLimit: '900', month: thisMonth, category: { id: 'Shopping', name: 'Shopping' } },
    { id: 'b-transport', monthlyLimit: '650', month: thisMonth, category: { id: 'Transport', name: 'Transport' } },
    { id: 'b-health', monthlyLimit: '800', month: thisMonth, category: { id: 'Health', name: 'Health' } },
    { id: 'b-ent', monthlyLimit: '300', month: thisMonth, category: { id: 'Entertainment', name: 'Entertainment' } },
    { id: 'b-util', monthlyLimit: '300', month: thisMonth, category: { id: 'Utilities', name: 'Utilities' } },
    // Previous month so navigating month selector feels populated
    { id: 'b-prev-housing', monthlyLimit: '3200', month: prevMonth, category: { id: 'Housing', name: 'Housing' } },
    { id: 'b-prev-food', monthlyLimit: '650', month: prevMonth, category: { id: 'Food', name: 'Food' } },
    { id: 'b-prev-shopping', monthlyLimit: '850', month: prevMonth, category: { id: 'Shopping', name: 'Shopping' } },
  ]
}

export function createInitialDemoGoals(): DemoGoal[] {
  return [
    {
      id: 'g-emergency',
      name: 'Emergency Fund',
      currentAmount: '50000',
      targetAmount: '50000',
      targetDate: futureMonthIso(1),
      icon: 'Shield',
    },
    {
      id: 'g-home',
      name: 'Down Payment — Lake House',
      currentAmount: '118500',
      targetAmount: '180000',
      targetDate: futureMonthIso(18),
      icon: 'Home',
    },
    {
      id: 'g-japan',
      name: 'Autumn in Japan',
      currentAmount: '6400',
      targetAmount: '10000',
      targetDate: futureMonthIso(8),
      icon: 'Plane',
    },
    {
      id: 'g-fire',
      name: 'Early Retirement Fund',
      currentAmount: '650000',
      targetAmount: '1500000',
      targetDate: futureMonthIso(96),
      icon: 'TrendingUp',
    },
  ]
}

export function computeDemoSummary(
  accounts: DemoAccount[],
  holdings: DemoHolding[],
  transactions: DemoTransaction[],
): DemoSummary {
  const accountsTotal = accounts.reduce((s, a) => s + parseFloat(a.balance || '0'), 0)
  const portfolioValue = holdings.reduce(
    (s, h) => s + Number(h.quantity) * Number(h.lastPrice),
    0,
  )
  const portfolioCost = holdings.reduce(
    (s, h) => s + Number(h.quantity) * Number(h.costBasis),
    0,
  )
  const portfolioPnL = portfolioValue - portfolioCost

  const currentMonth = new Date().getMonth()
  const currentYear = new Date().getFullYear()
  let monthlyIncome = 0
  let monthlyExpenses = 0

  transactions.forEach((t) => {
    const d = new Date(t.date)
    if (d.getMonth() === currentMonth && d.getFullYear() === currentYear) {
      const amt = parseFloat(t.amount)
      if (t.category?.type === 'income' || amt > 0) {
        monthlyIncome += Math.abs(amt)
      } else {
        monthlyExpenses += Math.abs(amt)
      }
    }
  })

  // Fallback if all demo dates rolled across month boundary
  if (monthlyIncome === 0 && monthlyExpenses === 0) {
    transactions.forEach((t) => {
      const amt = parseFloat(t.amount)
      if (amt > 0) monthlyIncome += amt
      else monthlyExpenses += Math.abs(amt)
    })
  }

  return {
    netWorth: accountsTotal + (portfolioValue - 312400),
    monthlyIncome,
    monthlyExpenses,
    netSavings: monthlyIncome - monthlyExpenses,
    portfolioValue,
    portfolioPnL,
  }
}

export function computeDemoCashflow(transactions: DemoTransaction[]): DemoCashflow {
  const expenseMap: Record<string, number> = {}
  let totalIncome = 0

  transactions.forEach((t) => {
    const amt = Math.abs(parseFloat(t.amount))
    const isIncome = t.category?.type === 'income' || parseFloat(t.amount) > 0
    if (isIncome) {
      totalIncome += amt
    } else {
      const cat = t.category?.name ?? 'Other'
      expenseMap[cat] = (expenseMap[cat] || 0) + amt
    }
  })

  const nodes: { name: string }[] = [
    { name: 'Salary' },
    { name: 'Freelance' },
    { name: 'Dividends' },
    { name: 'Cash Flow' },
  ]

  const salaryVal = Math.round(totalIncome * 0.64)
  const freelanceVal = Math.round(totalIncome * 0.28)
  const dividendVal = Math.max(0, Math.round(totalIncome - salaryVal - freelanceVal))

  const links: { source: number; target: number; value: number }[] = [
    { source: 0, target: 3, value: Math.max(1, salaryVal) },
    { source: 1, target: 3, value: Math.max(1, freelanceVal) },
    { source: 2, target: 3, value: Math.max(1, dividendVal) },
  ]

  Object.entries(expenseMap)
    .sort((a, b) => b[1] - a[1])
    .forEach(([name, value]) => {
      if (value <= 0) return
      const idx = nodes.length
      nodes.push({ name })
      links.push({ source: 3, target: idx, value: Math.round(value) })
    })

  return { nodes, links, totalIncome: Math.round(totalIncome) }
}

export { performance as demoPerformance, incomeVsExpense as demoIncomeVsExpense }
