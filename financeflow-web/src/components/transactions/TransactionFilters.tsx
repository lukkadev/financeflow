import { Search, X } from 'lucide-react'
import type { TransactionFilter } from '@/types'
import { useCategories } from '@/hooks/useFinance'
import { TYPE_LABELS, STATUS_LABELS } from '@/lib/format'

interface Props {
  filter: TransactionFilter
  onChange: (f: TransactionFilter) => void
}

export function TransactionFilters({ filter, onChange }: Props) {
  const { data: categories = [] } = useCategories()
  const set = (patch: Partial<TransactionFilter>) =>
    onChange({ ...filter, ...patch, page: 0 })

  const hasFilters = !!(
    filter.type ||
    filter.status ||
    filter.categoryId ||
    filter.startDate ||
    filter.endDate ||
    filter.search
  )

  return (
    <div className="card p-4 space-y-3">
      <div className="flex items-center gap-2">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-text-tertiary" />
          <input
            type="search"
            placeholder="Buscar por título ou descrição"
            className="input pl-9"
            value={filter.search ?? ''}
            onChange={(e) => set({ search: e.target.value || undefined })}
          />
        </div>
        {hasFilters && (
          <button
            className="btn-ghost text-xs"
            onClick={() => onChange({ page: 0, size: filter.size })}
          >
            <X className="h-3 w-3" />
            Limpar
          </button>
        )}
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-5 gap-2">
        <select
          className="input text-sm"
          value={filter.type ?? ''}
          onChange={(e) => set({ type: (e.target.value || undefined) as never })}
        >
          <option value="">Tipo: todos</option>
          {Object.entries(TYPE_LABELS).map(([k, v]) => (
            <option key={k} value={k}>
              {v}
            </option>
          ))}
        </select>

        <select
          className="input text-sm"
          value={filter.status ?? ''}
          onChange={(e) => set({ status: (e.target.value || undefined) as never })}
        >
          <option value="">Status: todos</option>
          {Object.entries(STATUS_LABELS).map(([k, v]) => (
            <option key={k} value={k}>
              {v}
            </option>
          ))}
        </select>

        <select
          className="input text-sm"
          value={filter.categoryId ?? ''}
          onChange={(e) =>
            set({ categoryId: e.target.value ? Number(e.target.value) : undefined })
          }
        >
          <option value="">Categoria: todas</option>
          {categories.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>

        <input
          type="date"
          className="input text-sm"
          value={filter.startDate ?? ''}
          onChange={(e) => set({ startDate: e.target.value || undefined })}
          aria-label="Data inicial"
        />

        <input
          type="date"
          className="input text-sm"
          value={filter.endDate ?? ''}
          onChange={(e) => set({ endDate: e.target.value || undefined })}
          aria-label="Data final"
        />
      </div>
    </div>
  )
}
