import axios, { AxiosError } from 'axios'
import type { ApiError } from '@/types'

export const api = axios.create({
  baseURL: '/api/v1',
  headers: { 'Content-Type': 'application/json' },
})

api.interceptors.response.use(
  (response) => response,
  (error: AxiosError<ApiError>) => {
    return Promise.reject(error)
  },
)

export function extractErrorMessage(error: unknown): string {
  if (axios.isAxiosError<ApiError>(error)) {
    if (error.response?.data?.fieldErrors?.length) {
      return error.response.data.fieldErrors
        .map((f) => `${f.field}: ${f.message}`)
        .join(' · ')
    }
    return error.response?.data?.message ?? error.message
  }
  if (error instanceof Error) return error.message
  return 'Erro inesperado'
}
