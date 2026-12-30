import { describe, it, expect } from 'vitest'
import {
  computeDemoCashflow,
  computeDemoSummary,
  createInitialDemoAccounts,
  createInitialDemoBudgets,
  createInitialDemoGoals,
  createInitialDemoHoldings,
  createInitialDemoTransactions,
} from '@/lib/demo-data'

describe('demo-data', () => {
  it('creates populated initial accounts, holdings, transactions, budgets, and goals', () => {
    expect(createInitialDemoAccounts().length).toBeGreaterThanOrEqual(4)
    expect(createInitialDemoHoldings().length).toBeGreaterThanOrEqual(5)
    expect(createInitialDemoTransactions().length).toBeGreaterThanOrEqual(15)
    expect(createInitialDemoBudgets().length).toBeGreaterThanOrEqual(5)
    expect(createInitialDemoGoals().length).toBeGreaterThanOrEqual(3)
  })

  it('computes summary values cleanly with positive net worth and income', () => {
    const summary = computeDemoSummary(
      createInitialDemoAccounts(),
      createInitialDemoHoldings(),
      createInitialDemoTransactions(),
    )
    expect(summary.netWorth).toBeGreaterThan(0)
    expect(summary.monthlyIncome).toBeGreaterThan(0)
    expect(summary.monthlyExpenses).toBeGreaterThan(0)
    expect(summary.portfolioValue).toBeGreaterThan(0)
  })

  it('builds a valid Cash Flow Sankey graph with hub node and positive link values', () => {
    const cashflow = computeDemoCashflow(createInitialDemoTransactions())
    const hubIndex = cashflow.nodes.findIndex((n) => n.name === 'Cash Flow')
    expect(hubIndex).toBeGreaterThanOrEqual(0)
    expect(cashflow.totalIncome).toBeGreaterThan(0)
    expect(cashflow.links.length).toBeGreaterThan(0)
    cashflow.links.forEach((l) => {
      expect(l.value).toBeGreaterThan(0)
    })
  })
})
