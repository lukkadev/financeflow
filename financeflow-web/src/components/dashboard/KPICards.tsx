import { ArrowDownRight, ArrowUpRight, TrendingUp, Wallet } from 'lucide-react'
import { formatCurrency, formatPercent } from '@/lib/format'
import { cn } from '@/lib/format'
import type { DashboardData } from '@/types'

export function KPICards({ data }: { data: DashboardData }) {
  const variation = data.monthVariation
  const isPositive = variation >= 0

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <Stat
        label="Saldo atual"
        value={formatCurrency(data.currentBalance)}
        icon={Wallet}
        accent
        trend={
          <span
            className={cn(
              'inline-flex items-center gap-1 text-xs font-medium',
              isPositive ? 'text-success-fg' : 'text-danger-fg',
            )}
          >
            {isPositive ? (
              <ArrowUpRight className="h-3 w-3" />
            ) : (
              <ArrowDownRight className="h-3 w-3" />
            )}
            {formatPercent(Math.abs(variation))} vs mês anterior
          </span>
        }
      />

      <Stat
        label="Receitas do mês"
        value={formatCurrency(data.monthIncome)}
        valueClassName="text-success-fg"
        cardClassName="bg-success-bg/30 border-success-border/40"
        icon={TrendingUp}
        iconClassName="text-success-fg bg-success-bg"
      />

      <Stat
        label="Despesas do mês"
        value={formatCurrency(data.monthExpense)}
        valueClassName="text-danger-fg"
        cardClassName="bg-danger-bg/30 border-danger-border/40"
        icon={ArrowDownRight}
        iconClassName="text-danger-fg bg-danger-bg"
      />

      <Stat
        label="Balanço do mês"
        value={formatCurrency(data.monthBalance)}
        valueClassName={data.monthBalance >= 0 ? 'text-success-fg' : 'text-danger-fg'}
      />
    </div>
  )
}

function Stat({
  label,
  value,
  icon: Icon,
  trend,
  accent,
  valueClassName,
  cardClassName,
  iconClassName,
}: {
  label: string
  value: string
  icon?: React.ComponentType<{ className?: string }>
  trend?: React.ReactNode
  accent?: boolean
  valueClassName?: string
  cardClassName?: string
  iconClassName?: string
}) {
  return (
    <div className={cn('card p-5', accent && 'ring-1 ring-accent/20', cardClassName)}>
      <div className="flex items-start justify-between">
        <div className="text-2xs uppercase tracking-wider text-text-secondary font-medium">
          {label}
        </div>
        {Icon && (
          <div
            className={cn(
              'h-8 w-8 rounded-lg flex items-center justify-center',
              iconClassName ?? 'bg-accent/10 text-accent',
            )}
          >
            <Icon className="h-4 w-4" />
          </div>
        )}
      </div>
      <div className={cn('mt-2 text-2xl font-semibold tabular-nums', valueClassName)}>
        {value}
      </div>
      {trend && <div className="mt-1.5">{trend}</div>}
    </div>
  )
}
