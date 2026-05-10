import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'
import { api, extractErrorMessage } from '@/lib/api'
import type {
  Category,
  CategoryReport,
  DashboardData,
  EvolutionReport,
  FinancialGoal,
  FinancialGoalInput,
  MonthlyReport,
  Statistics,
  TransactionType,
} from '@/types'

export function useDashboard() {
  return useQuery({
    queryKey: ['dashboard'],
    queryFn: async () => (await api.get<DashboardData>('/dashboard')).data,
  })
}

export function useStatistics() {
  return useQuery({
    queryKey: ['statistics'],
    queryFn: async () => (await api.get<Statistics>('/statistics')).data,
  })
}

export function useMonthlyReport(year: number, month: number) {
  return useQuery({
    queryKey: ['reports', 'monthly', year, month],
    queryFn: async () =>
      (await api.get<MonthlyReport>('/reports/monthly', { params: { year, month } })).data,
  })
}

export function useEvolution(startDate: string, endDate: string) {
  return useQuery({
    queryKey: ['reports', 'evolution', startDate, endDate],
    queryFn: async () =>
      (
        await api.get<EvolutionReport>('/reports/evolution', {
          params: { startDate, endDate },
        })
      ).data,
  })
}

export function useCategoryReport(
  startDate: string,
  endDate: string,
  type: TransactionType = 'EXPENSE',
) {
  return useQuery({
    queryKey: ['reports', 'categories', startDate, endDate, type],
    queryFn: async () =>
      (
        await api.get<CategoryReport[]>('/reports/categories', {
          params: { startDate, endDate, type },
        })
      ).data,
  })
}

export function useCategories() {
  return useQuery({
    queryKey: ['categories'],
    queryFn: async () => (await api.get<Category[]>('/categories')).data,
  })
}

export function useGoals() {
  return useQuery({
    queryKey: ['goals'],
    queryFn: async () => (await api.get<FinancialGoal[]>('/goals')).data,
  })
}

export function useCreateGoal() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: async (input: FinancialGoalInput) => {
      const { data } = await api.post<FinancialGoal>('/goals', input)
      return data
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['goals'] })
      qc.invalidateQueries({ queryKey: ['dashboard'] })
      toast.success('Meta criada')
    },
    onError: (e) => toast.error(extractErrorMessage(e)),
  })
}

export function useContributeGoal() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: async ({ id, amount }: { id: number; amount: number }) => {
      const { data } = await api.post<FinancialGoal>(
        `/goals/${id}/contributions`,
        null,
        { params: { amount } },
      )
      return data
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['goals'] })
      qc.invalidateQueries({ queryKey: ['dashboard'] })
      toast.success('Aporte registrado')
    },
    onError: (e) => toast.error(extractErrorMessage(e)),
  })
}

export function useDeleteGoal() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: async (id: number) => {
      await api.delete(`/goals/${id}`)
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['goals'] })
      qc.invalidateQueries({ queryKey: ['dashboard'] })
      toast.success('Meta removida')
    },
    onError: (e) => toast.error(extractErrorMessage(e)),
  })
}
