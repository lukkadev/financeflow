import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import type { Transaction } from '@/types'
import { formatCurrency, formatDate, getCategoryColor } from '@/lib/format'
import { getCategoryIcon } from '@/lib/icons'
import { cn } from '@/lib/format'
import { EmptyState } from '@/components/ui/primitives'
import { ArrowLeftRight } from 'lucide-react'

export function RecentTransactions({ items }: { items: Transaction[] }) {
  if (!items.length) {
    return <EmptyState icon={ArrowLeftRight} title="Nenhuma transação ainda" />
  }

  return (
    <ul className="divide-y divide-border">
      {items.map((tx) => {
        const Icon = getCategoryIcon(tx.category.name)
        const color = tx.category.color ?? getCategoryColor(tx.category.name)
        const isIncome = tx.type === 'INCOME'
        return (
          <li key={tx.id} className="flex items-center gap-3 py-3">
            <div
              className="h-9 w-9 rounded-full flex items-center justify-center flex-shrink-0"
              style={{ backgroundColor: `${color}20`, color }}
            >
              <Icon className="h-4 w-4" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-sm font-medium truncate">{tx.title}</div>
              <div className="text-xs text-text-tertiary">
                {formatDate(tx.transactionDate, 'dd MMM')} · {tx.category.name}
              </div>
            </div>
            <div
              className={cn(
                'text-sm font-medium tabular-nums',
                isIncome ? 'text-success-fg' : 'text-danger-fg',
              )}
            >
              {isIncome ? '+' : '−'}
              {formatCurrency(Math.abs(tx.amount))}
            </div>
          </li>
        )
      })}
      <li className="pt-3">
        <Link
          to="/transactions"
          className="inline-flex items-center gap-1 text-xs font-medium text-accent hover:underline"
        >
          Ver todas <ArrowRight className="h-3 w-3" />
        </Link>
      </li>
    </ul>
  )
}
