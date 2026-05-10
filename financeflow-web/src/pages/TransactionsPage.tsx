import { useState } from 'react'
import { Plus, Pencil, Trash2, ChevronLeft, ChevronRight } from 'lucide-react'
import {
  useTransactions,
  useCreateTransaction,
  useUpdateTransaction,
  useDeleteTransaction,
} from '@/hooks/useTransactions'
import type { Transaction, TransactionFilter, TransactionInput } from '@/types'
import { TransactionFilters } from '@/components/transactions/TransactionFilters'
import { TransactionForm } from '@/components/transactions/TransactionForm'
import { Modal } from '@/components/ui/Modal'
import { Badge, EmptyState, ErrorBlock, LoadingBlock } from '@/components/ui/primitives'
import {
  formatCurrency,
  formatDate,
  getCategoryColor,
  PAYMENT_METHOD_LABELS,
  STATUS_LABELS,
  cn,
} from '@/lib/format'
import { getCategoryIcon } from '@/lib/icons'
import { extractErrorMessage } from '@/lib/api'
import { ArrowLeftRight } from 'lucide-react'

export function TransactionsPage() {
  const [filter, setFilter] = useState<TransactionFilter>({ page: 0, size: 20 })
  const [showForm, setShowForm] = useState(false)
  const [editing, setEditing] = useState<Transaction | null>(null)
  const [deleting, setDeleting] = useState<Transaction | null>(null)

  const { data, isLoading, error } = useTransactions(filter)
  const create = useCreateTransaction()
  const update = useUpdateTransaction()
  const remove = useDeleteTransaction()

  const handleCreate = (input: TransactionInput) => {
    create.mutate(input, { onSuccess: () => setShowForm(false) })
  }
  const handleUpdate = (input: TransactionInput) => {
    if (!editing) return
    update.mutate(
      { id: editing.id, input },
      { onSuccess: () => setEditing(null) },
    )
  }
  const handleDelete = () => {
    if (!deleting) return
    remove.mutate(deleting.id, { onSuccess: () => setDeleting(null) })
  }

  return (
    <div className="p-4 md:p-6 lg:p-8 space-y-6 max-w-7xl mx-auto">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-2xl font-semibold">Transações</h1>
          <p className="text-sm text-text-secondary mt-1">
            Lance receitas e despesas e acompanhe o histórico.
          </p>
        </div>
        <button className="btn-primary" onClick={() => setShowForm(true)}>
          <Plus className="h-4 w-4" />
          Nova transação
        </button>
      </div>

      <TransactionFilters filter={filter} onChange={setFilter} />

      <div className="card overflow-hidden">
        {isLoading ? (
          <LoadingBlock />
        ) : error ? (
          <div className="p-4">
            <ErrorBlock message={extractErrorMessage(error)} />
          </div>
        ) : !data || data.content.length === 0 ? (
          <EmptyState
            icon={ArrowLeftRight}
            title="Nenhuma transação encontrada"
            description="Tente limpar os filtros ou criar uma nova transação."
            action={
              <button className="btn-primary" onClick={() => setShowForm(true)}>
                <Plus className="h-4 w-4" />
                Nova transação
              </button>
            }
          />
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-bg-secondary text-text-secondary">
                  <tr className="text-left">
                    <th className="px-4 py-2.5 font-medium">Transação</th>
                    <th className="px-4 py-2.5 font-medium">Categoria</th>
                    <th className="px-4 py-2.5 font-medium">Pagamento</th>
                    <th className="px-4 py-2.5 font-medium">Data</th>
                    <th className="px-4 py-2.5 font-medium">Status</th>
                    <th className="px-4 py-2.5 font-medium text-right">Valor</th>
                    <th className="px-4 py-2.5 font-medium" aria-label="Ações" />
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {data.content.map((tx) => {
                    const Icon = getCategoryIcon(tx.category.name)
                    const color = tx.category.color ?? getCategoryColor(tx.category.name)
                    return (
                      <tr key={tx.id} className="hover:bg-bg-tertiary/40">
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-2.5">
                            <div
                              className="h-8 w-8 rounded-full flex items-center justify-center flex-shrink-0"
                              style={{ backgroundColor: `${color}20`, color }}
                            >
                              <Icon className="h-3.5 w-3.5" />
                            </div>
                            <div className="min-w-0">
                              <div className="font-medium truncate max-w-[220px]">{tx.title}</div>
                              {tx.description && (
                                <div className="text-xs text-text-tertiary truncate max-w-[220px]">
                                  {tx.description}
                                </div>
                              )}
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-3 text-text-secondary">{tx.category.name}</td>
                        <td className="px-4 py-3 text-text-secondary text-xs">
                          {PAYMENT_METHOD_LABELS[tx.paymentMethod]}
                        </td>
                        <td className="px-4 py-3 text-text-secondary tabular-nums">
                          {formatDate(tx.transactionDate)}
                        </td>
                        <td className="px-4 py-3">
                          <Badge
                            variant={
                              tx.status === 'COMPLETED'
                                ? 'success'
                                : tx.status === 'PENDING'
                                  ? 'warning'
                                  : 'danger'
                            }
                          >
                            {STATUS_LABELS[tx.status]}
                          </Badge>
                        </td>
                        <td
                          className={cn(
                            'px-4 py-3 text-right font-medium tabular-nums',
                            tx.type === 'INCOME' ? 'text-success-fg' : 'text-danger-fg',
                          )}
                        >
                          {tx.type === 'INCOME' ? '+' : '−'}
                          {formatCurrency(Math.abs(tx.amount))}
                        </td>
                        <td className="px-2 py-3 text-right">
                          <div className="flex items-center justify-end gap-1">
                            <button
                              onClick={() => setEditing(tx)}
                              className="p-1.5 rounded text-text-tertiary hover:bg-bg-tertiary hover:text-text-primary"
                              aria-label="Editar"
                            >
                              <Pencil className="h-3.5 w-3.5" />
                            </button>
                            <button
                              onClick={() => setDeleting(tx)}
                              className="p-1.5 rounded text-text-tertiary hover:bg-danger-bg hover:text-danger-fg"
                              aria-label="Remover"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>

            <div className="flex items-center justify-between border-t border-border px-4 py-3 text-sm">
              <div className="text-text-tertiary">
                {data.totalElements} transações · página {data.page + 1} de{' '}
                {Math.max(1, data.totalPages)}
              </div>
              <div className="flex items-center gap-1">
                <button
                  className="btn-ghost"
                  disabled={data.first}
                  onClick={() =>
                    setFilter({ ...filter, page: Math.max(0, (filter.page ?? 0) - 1) })
                  }
                >
                  <ChevronLeft className="h-4 w-4" />
                  Anterior
                </button>
                <button
                  className="btn-ghost"
                  disabled={data.last}
                  onClick={() => setFilter({ ...filter, page: (filter.page ?? 0) + 1 })}
                >
                  Próxima
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </>
        )}
      </div>

      <Modal
        open={showForm}
        onClose={() => setShowForm(false)}
        title="Nova transação"
        description="Lance uma receita ou despesa."
      >
        <TransactionForm
          onSubmit={handleCreate}
          onCancel={() => setShowForm(false)}
          isSubmitting={create.isPending}
        />
      </Modal>

      <Modal
        open={!!editing}
        onClose={() => setEditing(null)}
        title="Editar transação"
      >
        {editing && (
          <TransactionForm
            initialData={editing}
            onSubmit={handleUpdate}
            onCancel={() => setEditing(null)}
            isSubmitting={update.isPending}
          />
        )}
      </Modal>

      <Modal
        open={!!deleting}
        onClose={() => setDeleting(null)}
        title="Remover transação"
        size="sm"
      >
        <p className="text-sm text-text-secondary">
          Tem certeza que deseja remover{' '}
          <span className="font-medium text-text-primary">{deleting?.title}</span>? Essa ação não
          pode ser desfeita.
        </p>
        <div className="mt-5 flex justify-end gap-2">
          <button className="btn-secondary" onClick={() => setDeleting(null)}>
            Cancelar
          </button>
          <button className="btn-danger" disabled={remove.isPending} onClick={handleDelete}>
            {remove.isPending ? 'Removendo…' : 'Remover'}
          </button>
        </div>
      </Modal>
    </div>
  )
}
