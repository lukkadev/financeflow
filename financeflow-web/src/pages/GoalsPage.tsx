import { useState } from 'react'
import { Plus, Target, Trash2, TrendingUp, Calendar } from 'lucide-react'
import { useGoals, useCreateGoal, useContributeGoal, useDeleteGoal } from '@/hooks/useFinance'
import type { FinancialGoal, FinancialGoalInput } from '@/types'
import { GoalForm } from '@/components/goals/GoalForm'
import { Modal } from '@/components/ui/Modal'
import { Badge, EmptyState, ErrorBlock, LoadingBlock } from '@/components/ui/primitives'
import { formatCurrency, formatDate, formatPercent } from '@/lib/format'
import { extractErrorMessage } from '@/lib/api'

export function GoalsPage() {
  const { data: goals = [], isLoading, error } = useGoals()
  const create = useCreateGoal()
  const contribute = useContributeGoal()
  const remove = useDeleteGoal()

  const [showForm, setShowForm] = useState(false)
  const [contributing, setContributing] = useState<FinancialGoal | null>(null)
  const [amount, setAmount] = useState('')
  const [deleting, setDeleting] = useState<FinancialGoal | null>(null)

  const handleCreate = (input: FinancialGoalInput) => {
    create.mutate(input, { onSuccess: () => setShowForm(false) })
  }

  const handleContribute = () => {
    if (!contributing) return
    const value = Number(amount)
    if (!value || value <= 0) return
    contribute.mutate(
      { id: contributing.id, amount: value },
      {
        onSuccess: () => {
          setContributing(null)
          setAmount('')
        },
      },
    )
  }

  return (
    <div className="p-4 md:p-6 lg:p-8 space-y-6 max-w-7xl mx-auto">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-2xl font-semibold">Metas financeiras</h1>
          <p className="text-sm text-text-secondary mt-1">
            Acompanhe o progresso dos seus objetivos.
          </p>
        </div>
        <button className="btn-primary" onClick={() => setShowForm(true)}>
          <Plus className="h-4 w-4" />
          Nova meta
        </button>
      </div>

      {isLoading ? (
        <LoadingBlock />
      ) : error ? (
        <ErrorBlock message={extractErrorMessage(error)} />
      ) : goals.length === 0 ? (
        <div className="card">
          <EmptyState
            icon={Target}
            title="Sem metas ainda"
            description="Crie sua primeira meta financeira pra começar a acompanhar o progresso."
            action={
              <button className="btn-primary" onClick={() => setShowForm(true)}>
                <Plus className="h-4 w-4" />
                Criar meta
              </button>
            }
          />
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {goals.map((g) => (
            <GoalCard
              key={g.id}
              goal={g}
              onContribute={() => setContributing(g)}
              onDelete={() => setDeleting(g)}
            />
          ))}
        </div>
      )}

      <Modal open={showForm} onClose={() => setShowForm(false)} title="Nova meta">
        <GoalForm
          onSubmit={handleCreate}
          onCancel={() => setShowForm(false)}
          isSubmitting={create.isPending}
        />
      </Modal>

      <Modal
        open={!!contributing}
        onClose={() => {
          setContributing(null)
          setAmount('')
        }}
        title={`Aportar em ${contributing?.name ?? ''}`}
        size="sm"
      >
        <div className="space-y-4">
          <div className="text-sm text-text-secondary">
            Atual: {formatCurrency(contributing?.currentAmount ?? 0)} de{' '}
            {formatCurrency(contributing?.targetAmount ?? 0)}
          </div>
          <div>
            <label className="label">Valor do aporte (R$)</label>
            <input
              type="number"
              step="0.01"
              className="input tabular-nums"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="0,00"
              autoFocus
            />
          </div>
          <div className="flex justify-end gap-2">
            <button
              className="btn-secondary"
              onClick={() => {
                setContributing(null)
                setAmount('')
              }}
            >
              Cancelar
            </button>
            <button
              className="btn-primary"
              onClick={handleContribute}
              disabled={contribute.isPending || !amount}
            >
              {contribute.isPending ? 'Salvando…' : 'Confirmar aporte'}
            </button>
          </div>
        </div>
      </Modal>

      <Modal
        open={!!deleting}
        onClose={() => setDeleting(null)}
        title="Remover meta"
        size="sm"
      >
        <p className="text-sm text-text-secondary">
          Remover <span className="font-medium text-text-primary">{deleting?.name}</span>? Essa
          ação não pode ser desfeita.
        </p>
        <div className="mt-5 flex justify-end gap-2">
          <button className="btn-secondary" onClick={() => setDeleting(null)}>
            Cancelar
          </button>
          <button
            className="btn-danger"
            onClick={() => {
              if (!deleting) return
              remove.mutate(deleting.id, { onSuccess: () => setDeleting(null) })
            }}
          >
            Remover
          </button>
        </div>
      </Modal>
    </div>
  )
}

function GoalCard({
  goal,
  onContribute,
  onDelete,
}: {
  goal: FinancialGoal
  onContribute: () => void
  onDelete: () => void
}) {
  const pct = Math.min(100, Number(goal.progressPercentage))
  const completed = goal.status === 'COMPLETED' || pct >= 100

  return (
    <div className="card p-5 flex flex-col">
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <div className="h-9 w-9 rounded-lg bg-accent/10 text-accent flex items-center justify-center flex-shrink-0">
            <Target className="h-4 w-4" />
          </div>
          <div className="min-w-0">
            <h3 className="font-semibold truncate">{goal.name}</h3>
            {goal.description && (
              <p className="text-xs text-text-tertiary truncate">{goal.description}</p>
            )}
          </div>
        </div>
        <button
          onClick={onDelete}
          className="p-1.5 rounded text-text-tertiary hover:bg-danger-bg hover:text-danger-fg flex-shrink-0"
          aria-label="Remover meta"
        >
          <Trash2 className="h-3.5 w-3.5" />
        </button>
      </div>

      <div className="mt-4 space-y-1">
        <div className="flex items-baseline justify-between">
          <span className="text-xl font-semibold tabular-nums">{formatPercent(pct, 0)}</span>
          {completed && <Badge variant="success">Concluída</Badge>}
        </div>
        <div className="h-2 rounded-full bg-bg-tertiary overflow-hidden">
          <div
            className={`h-full transition-all ${
              completed ? 'bg-success-fg' : 'bg-accent'
            }`}
            style={{ width: `${pct}%` }}
          />
        </div>
        <div className="flex items-center justify-between text-xs text-text-tertiary tabular-nums pt-1">
          <span>{formatCurrency(goal.currentAmount)}</span>
          <span>{formatCurrency(goal.targetAmount)}</span>
        </div>
      </div>

      <div className="mt-4 flex items-center gap-3 text-xs text-text-secondary">
        <span className="inline-flex items-center gap-1">
          <Calendar className="h-3 w-3" />
          {formatDate(goal.deadline)}
        </span>
        <span className="text-text-tertiary">
          {goal.daysRemaining > 0 ? `${goal.daysRemaining} dias restantes` : 'no prazo'}
        </span>
      </div>

      {!completed && (
        <button className="btn-secondary mt-4 w-full" onClick={onContribute}>
          <TrendingUp className="h-4 w-4" />
          Fazer aporte
        </button>
      )}
    </div>
  )
}
