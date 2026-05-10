import { Link } from 'react-router-dom'
import { ArrowRight, Target } from 'lucide-react'
import type { FinancialGoal } from '@/types'
import { formatCurrency, formatPercent } from '@/lib/format'
import { EmptyState } from '@/components/ui/primitives'

export function ActiveGoals({ items }: { items: FinancialGoal[] }) {
  if (!items.length) {
    return (
      <EmptyState
        icon={Target}
        title="Sem metas ativas"
        description="Defina suas metas financeiras pra acompanhar o progresso."
      />
    )
  }

  return (
    <ul className="space-y-4">
      {items.slice(0, 3).map((g) => {
        const pct = Math.min(100, Number(g.progressPercentage))
        return (
          <li key={g.id}>
            <div className="flex items-center justify-between text-sm">
              <div className="font-medium truncate pr-2">{g.name}</div>
              <div className="text-text-tertiary text-xs whitespace-nowrap">
                {g.daysRemaining > 0 ? `${g.daysRemaining} dias` : 'no prazo'}
              </div>
            </div>
            <div className="mt-2 flex items-center gap-3">
              <div className="flex-1 h-2 rounded-full bg-bg-tertiary overflow-hidden">
                <div
                  className="h-full bg-accent transition-all"
                  style={{ width: `${pct}%` }}
                />
              </div>
              <div className="text-xs font-medium tabular-nums w-12 text-right">
                {formatPercent(pct, 0)}
              </div>
            </div>
            <div className="mt-1 text-2xs text-text-tertiary tabular-nums">
              {formatCurrency(g.currentAmount)} / {formatCurrency(g.targetAmount)}
            </div>
          </li>
        )
      })}
      <li>
        <Link
          to="/goals"
          className="inline-flex items-center gap-1 text-xs font-medium text-accent hover:underline"
        >
          Ver todas as metas <ArrowRight className="h-3 w-3" />
        </Link>
      </li>
    </ul>
  )
}
