import {
  Bar,
  BarChart,
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  CartesianGrid,
} from 'recharts'
import type { CategoryReport, EvolutionPoint } from '@/types'
import { formatCurrency, getCategoryColor, MONTH_NAMES } from '@/lib/format'

export function CategoryDonut({ data }: { data: CategoryReport[] }) {
  const chartData = data.slice(0, 6).map((d) => ({
    name: d.categoryName,
    value: d.total,
    color: d.color ?? getCategoryColor(d.categoryName),
  }))

  if (!chartData.length) {
    return (
      <div className="flex h-60 items-center justify-center text-sm text-text-tertiary">
        Sem dados no período
      </div>
    )
  }

  return (
    <ResponsiveContainer width="100%" height={260}>
      <PieChart>
        <Pie
          data={chartData}
          dataKey="value"
          nameKey="name"
          innerRadius={60}
          outerRadius={95}
          paddingAngle={2}
          stroke="rgb(var(--bg-primary))"
          strokeWidth={2}
        >
          {chartData.map((entry, i) => (
            <Cell key={i} fill={entry.color} />
          ))}
        </Pie>
        <Tooltip
          formatter={(value: number) => formatCurrency(value)}
          contentStyle={{
            background: 'rgb(var(--bg-primary))',
            border: '1px solid rgb(var(--border-default))',
            borderRadius: '8px',
            fontSize: '12px',
          }}
        />
        <Legend
          iconType="circle"
          iconSize={8}
          wrapperStyle={{ fontSize: '12px', paddingTop: '8px' }}
        />
      </PieChart>
    </ResponsiveContainer>
  )
}

export function EvolutionChart({ data }: { data: EvolutionPoint[] }) {
  const chartData = data.map((p) => {
    const [year, month] = p.period.split('-')
    return {
      label: `${MONTH_NAMES[parseInt(month, 10) - 1].slice(0, 3)}/${year.slice(2)}`,
      receitas: Number(p.income),
      despesas: Number(p.expense),
      saldo: Number(p.balance),
    }
  })

  if (!chartData.length) {
    return (
      <div className="flex h-60 items-center justify-center text-sm text-text-tertiary">
        Sem dados no período
      </div>
    )
  }

  return (
    <ResponsiveContainer width="100%" height={260}>
      <BarChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
        <CartesianGrid
          strokeDasharray="3 3"
          stroke="rgb(var(--border-default))"
          vertical={false}
        />
        <XAxis
          dataKey="label"
          stroke="rgb(var(--text-tertiary))"
          fontSize={11}
          tickLine={false}
          axisLine={false}
        />
        <YAxis
          stroke="rgb(var(--text-tertiary))"
          fontSize={11}
          tickLine={false}
          axisLine={false}
          tickFormatter={(v) => `R$ ${(v / 1000).toFixed(0)}k`}
        />
        <Tooltip
          formatter={(value: number) => formatCurrency(value)}
          contentStyle={{
            background: 'rgb(var(--bg-primary))',
            border: '1px solid rgb(var(--border-default))',
            borderRadius: '8px',
            fontSize: '12px',
          }}
        />
        <Legend
          iconType="circle"
          iconSize={8}
          wrapperStyle={{ fontSize: '12px', paddingTop: '8px' }}
        />
        <Bar dataKey="receitas" fill="#22c55e" radius={[4, 4, 0, 0]} />
        <Bar dataKey="despesas" fill="#ef4444" radius={[4, 4, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  )
}
