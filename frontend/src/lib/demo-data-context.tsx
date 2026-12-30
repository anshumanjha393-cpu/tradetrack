import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react'
import {
  computeDemoCashflow,
  computeDemoSummary,
  createInitialDemoAccounts,
  createInitialDemoBudgets,
  createInitialDemoGoals,
  createInitialDemoHoldings,
  createInitialDemoTransactions,
  type DemoAccount,
  type DemoBudget,
  type DemoCashflow,
  type DemoGoal,
  type DemoHolding,
  type DemoSummary,
  type DemoTransaction,
} from './demo-data'

interface DemoDataContextType {
  accounts: DemoAccount[]
  transactions: DemoTransaction[]
  holdings: DemoHolding[]
  budgets: DemoBudget[]
  goals: DemoGoal[]
  summary: DemoSummary
  cashflow: DemoCashflow
  addAccount: (data: { name: string; type: string; balance: number }) => void
  deleteAccount: (id: string) => void
  addTransaction: (data: {
    accountId: string
    categoryId?: string
    amount: number
    description: string
    date: string
  }) => void
  deleteTransaction: (id: string) => void
  addHolding: (data: { ticker: string; quantity: number; costBasis: number; lastPrice: number }) => void
  deleteHolding: (id: string) => void
  refreshHoldingPrices: () => DemoHolding[]
  addBudget: (data: { categoryId: string; monthlyLimit: number; month: string }) => void
  deleteBudget: (id: string) => void
  addGoal: (data: { name: string; targetAmount: number; currentAmount: number; targetDate: string; icon?: string }) => void
  deleteGoal: (id: string) => void
  resetDemo: () => void
}

const DemoDataContext = createContext<DemoDataContextType | null>(null)

function genId(prefix: string) {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`
}

export function DemoDataProvider({ children }: { children: ReactNode }) {
  const [accounts, setAccounts] = useState<DemoAccount[]>(() => createInitialDemoAccounts())
  const [transactions, setTransactions] = useState<DemoTransaction[]>(() => createInitialDemoTransactions())
  const [holdings, setHoldings] = useState<DemoHolding[]>(() => createInitialDemoHoldings())
  const [budgets, setBudgets] = useState<DemoBudget[]>(() => createInitialDemoBudgets())
  const [goals, setGoals] = useState<DemoGoal[]>(() => createInitialDemoGoals())

  const summary = useMemo(
    () => computeDemoSummary(accounts, holdings, transactions),
    [accounts, holdings, transactions],
  )

  const cashflow = useMemo(
    () => computeDemoCashflow(transactions),
    [transactions],
  )

  const addAccount = useCallback((data: { name: string; type: string; balance: number }) => {
    setAccounts((prev) => [
      ...prev,
      { id: genId('acc'), name: data.name, type: data.type, balance: data.balance.toFixed(2) },
    ])
  }, [])

  const deleteAccount = useCallback((id: string) => {
    setAccounts((prev) => prev.filter((a) => a.id !== id))
  }, [])

  const addTransaction = useCallback(
    (data: { accountId: string; categoryId?: string; amount: number; description: string; date: string }) => {
      const catName = data.categoryId || 'Other'
      const catType: 'income' | 'expense' = data.amount >= 0 || catName === 'Income' ? 'income' : 'expense'
      setTransactions((prev) => [
        {
          id: genId('tx'),
          accountId: data.accountId,
          description: data.description,
          amount: data.amount.toFixed(2),
          date: data.date,
          categoryId: catName,
          category: { name: catName, type: catType },
        },
        ...prev,
      ])
    },
    [],
  )

  const deleteTransaction = useCallback((id: string) => {
    setTransactions((prev) => prev.filter((t) => t.id !== id))
  }, [])

  const addHolding = useCallback(
    (data: { ticker: string; quantity: number; costBasis: number; lastPrice: number }) => {
      setHoldings((prev) => [
        {
          id: genId('h'),
          ticker: data.ticker.toUpperCase(),
          name: data.ticker.toUpperCase(),
          quantity: String(data.quantity),
          costBasis: data.costBasis.toFixed(2),
          lastPrice: data.lastPrice.toFixed(2),
          lastFetched: new Date().toISOString(),
          priceSource: 'live',
        },
        ...prev,
      ])
    },
    [],
  )

  const deleteHolding = useCallback((id: string) => {
    setHoldings((prev) => prev.filter((h) => h.id !== id))
  }, [])

  const refreshHoldingPrices = useCallback(() => {
    const now = new Date().toISOString()
    let updated: DemoHolding[] = []
    setHoldings((prev) => {
      updated = prev.map((h) => {
        // Gentle ±1.2% market jitter for live demo feel
        const factor = 1 + (Math.random() - 0.48) * 0.024
        const nextPrice = Math.max(1, Number(h.lastPrice) * factor)
        return {
          ...h,
          lastPrice: nextPrice.toFixed(2),
          lastFetched: now,
          priceSource: 'live' as const,
        }
      })
      return updated
    })
    return updated
  }, [])

  const addBudget = useCallback((data: { categoryId: string; monthlyLimit: number; month: string }) => {
    const normalizedMonth = data.month.length === 7 ? `${data.month}-01` : data.month
    setBudgets((prev) => [
      ...prev,
      {
        id: genId('b'),
        monthlyLimit: String(data.monthlyLimit),
        month: normalizedMonth,
        category: { id: data.categoryId, name: data.categoryId },
      },
    ])
  }, [])

  const deleteBudget = useCallback((id: string) => {
    setBudgets((prev) => prev.filter((b) => b.id !== id))
  }, [])

  const addGoal = useCallback(
    (data: { name: string; targetAmount: number; currentAmount: number; targetDate: string; icon?: string }) => {
      setGoals((prev) => [
        ...prev,
        {
          id: genId('g'),
          name: data.name,
          targetAmount: String(data.targetAmount),
          currentAmount: String(data.currentAmount),
          targetDate: data.targetDate,
          icon: data.icon ?? 'Target',
        },
      ])
    },
    [],
  )

  const deleteGoal = useCallback((id: string) => {
    setGoals((prev) => prev.filter((g) => g.id !== id))
  }, [])

  const resetDemo = useCallback(() => {
    setAccounts(createInitialDemoAccounts())
    setTransactions(createInitialDemoTransactions())
    setHoldings(createInitialDemoHoldings())
    setBudgets(createInitialDemoBudgets())
    setGoals(createInitialDemoGoals())
  }, [])

  const value = useMemo<DemoDataContextType>(
    () => ({
      accounts,
      transactions,
      holdings,
      budgets,
      goals,
      summary,
      cashflow,
      addAccount,
      deleteAccount,
      addTransaction,
      deleteTransaction,
      addHolding,
      deleteHolding,
      refreshHoldingPrices,
      addBudget,
      deleteBudget,
      addGoal,
      deleteGoal,
      resetDemo,
    }),
    [
      accounts,
      transactions,
      holdings,
      budgets,
      goals,
      summary,
      cashflow,
      addAccount,
      deleteAccount,
      addTransaction,
      deleteTransaction,
      addHolding,
      deleteHolding,
      refreshHoldingPrices,
      addBudget,
      deleteBudget,
      addGoal,
      deleteGoal,
      resetDemo,
    ],
  )

  return <DemoDataContext.Provider value={value}>{children}</DemoDataContext.Provider>
}

export function useDemoData() {
  const ctx = useContext(DemoDataContext)
  if (!ctx) throw new Error('useDemoData must be used within DemoDataProvider')
  return ctx
}
