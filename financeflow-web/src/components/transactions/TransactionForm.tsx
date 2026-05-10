import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useEffect } from 'react'
import type { Transaction, TransactionInput } from '@/types'
import { useCategories } from '@/hooks/useFinance'
import { PAYMENT_METHOD_LABELS, STATUS_LABELS } from '@/lib/format'

const schema = z.object({
  title: z.string().min(1, 'Obrigatório').max(120),
  description: z.string().max(500).optional(),
  type: z.enum(['INCOME', 'EXPENSE']),
  amount: z.coerce.number().min(0.01, 'Maior que zero'),
  categoryId: z.coerce.number().min(1, 'Selecione uma categoria'),
  paymentMethod: z.enum([
    'CASH',
    'CREDIT_CARD',
    'DEBIT_CARD',
    'PIX',
    'BANK_TRANSFER',
    'BOLETO',
    'OTHER',
  ]),
  status: z.enum(['PENDING', 'COMPLETED', 'CANCELED']),
  transactionDate: z.string().min(1, 'Obrigatório'),
})

type FormValues = z.infer<typeof schema>

interface Props {
  initialData?: Transaction
  onSubmit: (data: TransactionInput) => void
  onCancel: () => void
  isSubmitting?: boolean
}

export function TransactionForm({ initialData, onSubmit, onCancel, isSubmitting }: Props) {
  const { data: categories = [] } = useCategories()

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: initialData
      ? {
          title: initialData.title,
          description: initialData.description ?? '',
          type: initialData.type,
          amount: initialData.amount,
          categoryId: initialData.category.id,
          paymentMethod: initialData.paymentMethod,
          status: initialData.status,
          transactionDate: initialData.transactionDate,
        }
      : {
          type: 'EXPENSE',
          status: 'COMPLETED',
          paymentMethod: 'CREDIT_CARD',
          transactionDate: new Date().toISOString().slice(0, 10),
        },
  })

  const type = watch('type')
  const filteredCategories = categories.filter(
    (c) => c.appliesTo === null || c.appliesTo === type,
  )

  useEffect(() => {
    const current = watch('categoryId')
    if (current && !filteredCategories.some((c) => c.id === Number(current))) {
      setValue('categoryId', 0)
    }
  }, [type, filteredCategories, watch, setValue])

  const submit = handleSubmit((data) => onSubmit(data as TransactionInput))

  return (
    <form onSubmit={submit} className="space-y-4">
      <div className="grid grid-cols-2 gap-2">
        <button
          type="button"
          onClick={() => setValue('type', 'EXPENSE')}
          className={`rounded-lg border-2 p-3 text-sm font-medium transition-colors ${
            type === 'EXPENSE'
              ? 'border-danger-fg bg-danger-bg/40 text-danger-fg'
              : 'border-border bg-bg-primary text-text-secondary hover:bg-bg-tertiary'
          }`}
        >
          💸 Despesa
        </button>
        <button
          type="button"
          onClick={() => setValue('type', 'INCOME')}
          className={`rounded-lg border-2 p-3 text-sm font-medium transition-colors ${
            type === 'INCOME'
              ? 'border-success-fg bg-success-bg/40 text-success-fg'
              : 'border-border bg-bg-primary text-text-secondary hover:bg-bg-tertiary'
          }`}
        >
          💰 Receita
        </button>
      </div>

      <div>
        <label className="label">Título</label>
        <input className="input" {...register('title')} placeholder="Ex: Mercado da semana" />
        {errors.title && <p className="text-xs text-danger-fg mt-1">{errors.title.message}</p>}
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="label">Valor (R$)</label>
          <input
            type="number"
            step="0.01"
            className="input tabular-nums"
            {...register('amount')}
            placeholder="0,00"
          />
          {errors.amount && (
            <p className="text-xs text-danger-fg mt-1">{errors.amount.message}</p>
          )}
        </div>
        <div>
          <label className="label">Data</label>
          <input type="date" className="input" {...register('transactionDate')} />
          {errors.transactionDate && (
            <p className="text-xs text-danger-fg mt-1">{errors.transactionDate.message}</p>
          )}
        </div>
      </div>

      <div>
        <label className="label">Categoria</label>
        <select className="input" {...register('categoryId')}>
          <option value="">Selecione…</option>
          {filteredCategories.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>
        {errors.categoryId && (
          <p className="text-xs text-danger-fg mt-1">{errors.categoryId.message}</p>
        )}
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="label">Método de pagamento</label>
          <select className="input" {...register('paymentMethod')}>
            {Object.entries(PAYMENT_METHOD_LABELS).map(([k, v]) => (
              <option key={k} value={k}>
                {v}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="label">Status</label>
          <select className="input" {...register('status')}>
            {Object.entries(STATUS_LABELS).map(([k, v]) => (
              <option key={k} value={k}>
                {v}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label className="label">Descrição (opcional)</label>
        <textarea
          className="input min-h-[60px]"
          {...register('description')}
          placeholder="Detalhes da transação"
        />
      </div>

      <div className="flex items-center justify-end gap-2 pt-2">
        <button type="button" className="btn-secondary" onClick={onCancel}>
          Cancelar
        </button>
        <button type="submit" className="btn-primary" disabled={isSubmitting}>
          {isSubmitting ? 'Salvando…' : initialData ? 'Salvar alterações' : 'Criar transação'}
        </button>
      </div>
    </form>
  )
}
