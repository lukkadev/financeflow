import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import type { FinancialGoalInput } from '@/types'

const schema = z.object({
  name: z.string().min(1, 'Obrigatório').max(120),
  description: z.string().max(500).optional(),
  targetAmount: z.coerce.number().min(0.01, 'Maior que zero'),
  currentAmount: z.coerce.number().min(0).optional(),
  deadline: z.string().min(1, 'Obrigatório'),
})

type FormValues = z.infer<typeof schema>

export function GoalForm({
  onSubmit,
  onCancel,
  isSubmitting,
}: {
  onSubmit: (data: FinancialGoalInput) => void
  onCancel: () => void
  isSubmitting?: boolean
}) {
  const tomorrow = new Date(Date.now() + 86400_000).toISOString().slice(0, 10)
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      currentAmount: 0,
      deadline: new Date(Date.now() + 86400_000 * 90).toISOString().slice(0, 10),
    },
  })

  return (
    <form onSubmit={handleSubmit((d) => onSubmit(d as FinancialGoalInput))} className="space-y-4">
      <div>
        <label className="label">Nome da meta</label>
        <input className="input" {...register('name')} placeholder="Ex: Viagem Japão" />
        {errors.name && <p className="text-xs text-danger-fg mt-1">{errors.name.message}</p>}
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="label">Valor alvo (R$)</label>
          <input
            type="number"
            step="0.01"
            className="input tabular-nums"
            {...register('targetAmount')}
            placeholder="15000"
          />
          {errors.targetAmount && (
            <p className="text-xs text-danger-fg mt-1">{errors.targetAmount.message}</p>
          )}
        </div>
        <div>
          <label className="label">Já guardado (R$)</label>
          <input
            type="number"
            step="0.01"
            className="input tabular-nums"
            {...register('currentAmount')}
            placeholder="0"
          />
        </div>
      </div>

      <div>
        <label className="label">Prazo</label>
        <input type="date" className="input" min={tomorrow} {...register('deadline')} />
        {errors.deadline && (
          <p className="text-xs text-danger-fg mt-1">{errors.deadline.message}</p>
        )}
      </div>

      <div>
        <label className="label">Descrição (opcional)</label>
        <textarea
          className="input min-h-[60px]"
          {...register('description')}
          placeholder="Detalhes sobre a meta"
        />
      </div>

      <div className="flex items-center justify-end gap-2 pt-2">
        <button type="button" className="btn-secondary" onClick={onCancel}>
          Cancelar
        </button>
        <button type="submit" className="btn-primary" disabled={isSubmitting}>
          {isSubmitting ? 'Salvando…' : 'Criar meta'}
        </button>
      </div>
    </form>
  )
}
