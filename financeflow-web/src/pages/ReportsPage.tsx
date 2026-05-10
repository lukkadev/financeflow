import { useMemo, useState } from 'react'
import { useMonthlyReport, useEvolution } from '@/hooks/useFinance'
import { CategoryDonut, EvolutionChart } from '@/components/dashboard/Charts'
import { LoadingBlock, ErrorBlock } from '@/components/ui/primitives'
import {
  formatCurrency,
  formatPercent,
  getCategoryColor,
  MONTH_NAMES,
} from '@/lib/format'
import { extractErrorMessage } from '@/lib/api'
import { format, subMonths } from 'date-fns'

export function ReportsPage() {
  const today = new Date()
  const [year, setYear] = useState(today.getFullYear())
  const [month, setMonth] = useState(today.getMonth() + 1)

  const { data: monthly, isLoading, error } = useMonthlyReport(year, month)

  const evolutionRange = useMemo(() => {
    const end = new Date(year, month - 1, 28)
    const start = subMonths(end, 11)
    return {
      startDate: format(start, 'yyyy-MM-01'),
      endDate: format(end, 'yyyy-MM-dd'),
    }
  }, [year, month])
  const { data: evolution } = useEvolution(evolutionRange.startDate, evolutionRange.endDate)

  return (
    <div className="p-4 md:p-6 lg:p-8 space-y-6 max-w-7xl mx-auto">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold">Relatórios</h1>
          <p className="text-sm text-text-secondary mt-1">
            Análise mensal, anual e por categoria.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <select
            className="input text-sm w-auto"
            value={month}
            onChange={(e) => setMonth(Number(e.target.value))}
          >
            {MONTH_NAMES.map((m, i) => (
              <option key={m} value={i + 1}>
                {m}
              </option>
            ))}
          </select>
          <select
            className="input text-sm w-auto tabular-nums"
            value={year}
            onChange={(e) => setYear(Number(e.target.value))}
          >
            {Array.from({ length: 5 }, (_, i) => today.getFullYear() - 2 + i).map((y) => (
              <option key={y} value={y}>
                {y}
              </option>
            ))}
          </select>
        </div>
      </div>

      {isLoading ? (
        <LoadingBlock />
      ) : error ? (
        <ErrorBlock message={extractErrorMessage(error)} />
      ) : !monthly ? null : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <Stat label="Receitas" value={formatCurrency(monthly.totalIncome)} positive />
            <Stat label="Despesas" value={formatCurrency(monthly.totalExpense)} negative />
            <Stat
              label="Saldo do mês"
              value={formatCurrency(monthly.balance)}
              positive={monthly.balance >= 0}
              negative={monthly.balance < 0}
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <section className="card p-5">
              <h2 className="text-base font-semibold mb-4">Despesas por categoria</h2>
              <CategoryDonut data={monthly.expenseByCategory} />
              <CategoryList items={monthly.expenseByCategory} />
            </section>

            <section className="card p-5">
              <h2 className="text-base font-semibold mb-4">Receitas por categoria</h2>
              <CategoryDonut data={monthly.incomeByCategory} />
              <CategoryList items={monthly.incomeByCategory} />
            </section>
          </div>

          <section className="card p-5">
            <h2 className="text-base font-semibold mb-4">Evolução nos últimos 12 meses</h2>
            <EvolutionChart data={evolution?.points ?? []} />
          </section>
        </>
      )}
    </div>
  )
}

function Stat({
  label,
  value,
  positive,
  negative,
}: {
  label: string
  value: string
  positive?: boolean
  negative?: boolean
}) {
  return (
    <div className="card p-5">
      <div className="text-2xs uppercase tracking-wider text-text-secondary font-medium">
        {label}
      </div>
      <div
        className={`mt-2 text-2xl font-semibold tabular-nums ${
          positive ? 'text-success-fg' : negative ? 'text-danger-fg' : ''
        }`}
      >
        {value}
      </div>
    </div>
  )
}

function CategoryList({
  items,
}: {
  items: { categoryName: string; total: number; percentage: number; color: string | null }[]
}) {
  if (!items.length) return null
  return (
    <ul className="mt-4 space-y-2 border-t border-border pt-4">
      {items.slice(0, 5).map((c) => {
        const color = c.color ?? getCategoryColor(c.categoryName)
        return (
          <li key={c.categoryName} className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-2">
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: color }}
              />
              <span>{c.categoryName}</span>
            </div>
            <div className="flex items-center gap-3 tabular-nums">
              <span className="font-medium">{formatCurrency(c.total)}</span>
              <span className="text-text-tertiary text-xs w-12 text-right">
                {formatPercent(c.percentage)}
              </span>
            </div>
          </li>
        )
      })}
    </ul>
  )
}
