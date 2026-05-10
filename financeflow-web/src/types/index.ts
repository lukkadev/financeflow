export type TransactionType = 'INCOME' | 'EXPENSE'
export type TransactionStatus = 'PENDING' | 'COMPLETED' | 'CANCELED'
export type PaymentMethod =
  | 'CASH'
  | 'CREDIT_CARD'
  | 'DEBIT_CARD'
  | 'PIX'
  | 'BANK_TRANSFER'
  | 'BOLETO'
  | 'OTHER'
export type GoalStatus = 'IN_PROGRESS' | 'COMPLETED' | 'CANCELED'

export interface Category {
  id: number
  name: string
  icon: string | null
  color: string | null
  appliesTo: TransactionType | null
  active: boolean
}

export interface Transaction {
  id: number
  title: string
  description: string | null
  type: TransactionType
  amount: number
  category: Category
  paymentMethod: PaymentMethod
  status: TransactionStatus
  transactionDate: string
  createdAt: string
  updatedAt: string
}

export interface TransactionInput {
  title: string
  description?: string
  type: TransactionType
  amount: number
  categoryId: number
  paymentMethod: PaymentMethod
  status: TransactionStatus
  transactionDate: string
}

export interface TransactionFilter {
  type?: TransactionType
  status?: TransactionStatus
  paymentMethod?: PaymentMethod
  categoryId?: number
  startDate?: string
  endDate?: string
  minAmount?: number
  maxAmount?: number
  search?: string
  page?: number
  size?: number
  sort?: string
}

export interface PageResponse<T> {
  content: T[]
  page: number
  size: number
  totalElements: number
  totalPages: number
  first: boolean
  last: boolean
}

export interface CategoryReport {
  categoryId: number
  categoryName: string
  color: string | null
  total: number
  percentage: number
  transactionCount: number
}

export interface MonthlyReport {
  year: number
  month: number
  totalIncome: number
  totalExpense: number
  balance: number
  averageDailyExpense: number
  expenseByCategory: CategoryReport[]
  incomeByCategory: CategoryReport[]
}

export interface EvolutionPoint {
  period: string
  income: number
  expense: number
  balance: number
  accumulated: number
}

export interface EvolutionReport {
  points: EvolutionPoint[]
  openingBalance: number
  closingBalance: number
}

export interface Statistics {
  currentBalance: number
  totalIncome: number
  totalExpense: number
  averageMonthlyIncome: number
  averageMonthlyExpense: number
  biggestExpense: number
  biggestIncome: number
  totalTransactions: number
  topExpenseCategory: string | null
  topIncomeCategory: string | null
}

export interface FinancialGoal {
  id: number
  name: string
  description: string | null
  targetAmount: number
  currentAmount: number
  progressPercentage: number
  deadline: string
  daysRemaining: number
  category: Category | null
  status: GoalStatus
}

export interface FinancialGoalInput {
  name: string
  description?: string
  targetAmount: number
  currentAmount?: number
  deadline: string
  categoryId?: number
}

export interface DashboardData {
  currentBalance: number
  monthIncome: number
  monthExpense: number
  monthBalance: number
  monthVariation: number
  recentTransactions: Transaction[]
  topCategories: CategoryReport[]
  activeGoals: FinancialGoal[]
}

export interface ApiError {
  timestamp: string
  status: number
  error: string
  message: string
  path: string
  fieldErrors?: { field: string; message: string }[]
}
