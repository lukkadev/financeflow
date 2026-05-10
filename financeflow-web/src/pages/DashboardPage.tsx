import { useDashboard } from '@/hooks/useFinance'
import { KPICards } from '@/components/dashboard/KPICards'
import { CategoryDonut, EvolutionChart } from '@/components/dashboard/Charts'
import { RecentTransactions } from '@/components/dashboard/RecentTransactions'
import { ActiveGoals } from '@/components/dashboard/ActiveGoals'
import { useEvolution } from '@/hooks/useFinance'
import { LoadingBlock, ErrorBlock } from '@/components/ui/primitives'
import { extractErrorMessage } from '@/lib/api'
import { format, subMonths } from 'date-fns'

export function DashboardPage() {
  const { data, isLoading, error } = useDashboard()

  const today = new Date()
  const startDate = format(subMonths(today, 5), 'yyyy-MM-01')
  const endDate = format(today, 'yyyy-MM-dd')
  const { data: evolution } = useEvolution(startDate, endDate)

  if (isLoading) return <LoadingBlock />
  if (error) return <PageWrapper><ErrorBlock message={extractErrorMessage(error)} /></PageWrapper>
  if (!data) return null

  return (
    <PageWrapper>
      <div>
        <h1 className="text-2xl font-semibold">Dashboard</h1>
        <p className="text-sm text-text-secondary mt-1">
          Visão geral das suas finanças.
        </p>
      </div>

      <KPICards data={data} />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <section className="card p-5 lg:col-span-2">
          <header className="flex items-center justify-between mb-4">
            <h2 className="text-base font-semibold">Evolução dos últimos 6 meses</h2>
            <span className="text-2xs font-mono text-text-tertiary">
              GET /reports/evolution
            </span>
          </header>
          <EvolutionChart data={evolution?.points ?? []} />
        </section>

        <section className="card p-5">
          <header className="flex items-center justify-between mb-4">
            <h2 className="text-base font-semibold">Despesas por categoria</h2>
          </header>
          <CategoryDonut data={data.topCategories} />
        </section>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <section className="card p-5">
          <header className="flex items-center justify-between mb-2">
            <h2 className="text-base font-semibold">Transações recentes</h2>
          </header>
          <RecentTransactions items={data.recentTransactions} />
        </section>

        <section className="card p-5">
          <header className="flex items-center justify-between mb-4">
            <h2 className="text-base font-semibold">Metas ativas</h2>
          </header>
          <ActiveGoals items={data.activeGoals} />
        </section>
      </div>
    </PageWrapper>
  )
}

function PageWrapper({ children }: { children: React.ReactNode }) {
  return <div className="p-4 md:p-6 lg:p-8 space-y-6 max-w-7xl mx-auto">{children}</div>
}
