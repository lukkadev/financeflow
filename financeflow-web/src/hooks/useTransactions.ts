import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'
import { api, extractErrorMessage } from '@/lib/api'
import type {
  PageResponse,
  Transaction,
  TransactionFilter,
  TransactionInput,
} from '@/types'

const buildParams = (filter: TransactionFilter) => {
  const params: Record<string, unknown> = {}
  Object.entries(filter).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      params[key] = value
    }
  })
  return params
}

export function useTransactions(filter: TransactionFilter = {}) {
  return useQuery({
    queryKey: ['transactions', filter],
    queryFn: async () => {
      const { data } = await api.get<PageResponse<Transaction>>('/transactions', {
        params: buildParams(filter),
      })
      return data
    },
  })
}

export function useCreateTransaction() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: async (input: TransactionInput) => {
      const { data } = await api.post<Transaction>('/transactions', input)
      return data
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['transactions'] })
      qc.invalidateQueries({ queryKey: ['dashboard'] })
      qc.invalidateQueries({ queryKey: ['statistics'] })
      qc.invalidateQueries({ queryKey: ['reports'] })
      toast.success('Transação criada')
    },
    onError: (e) => toast.error(extractErrorMessage(e)),
  })
}

export function useUpdateTransaction() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: async ({ id, input }: { id: number; input: TransactionInput }) => {
      const { data } = await api.put<Transaction>(`/transactions/${id}`, input)
      return data
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['transactions'] })
      qc.invalidateQueries({ queryKey: ['dashboard'] })
      qc.invalidateQueries({ queryKey: ['reports'] })
      toast.success('Transação atualizada')
    },
    onError: (e) => toast.error(extractErrorMessage(e)),
  })
}

export function useDeleteTransaction() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: async (id: number) => {
      await api.delete(`/transactions/${id}`)
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['transactions'] })
      qc.invalidateQueries({ queryKey: ['dashboard'] })
      qc.invalidateQueries({ queryKey: ['reports'] })
      toast.success('Transação removida')
    },
    onError: (e) => toast.error(extractErrorMessage(e)),
  })
}
