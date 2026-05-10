package com.financeflow.api.dto.response;

import java.math.BigDecimal;
import java.util.List;

public record DashboardResponse(
        BigDecimal currentBalance,
        BigDecimal monthIncome,
        BigDecimal monthExpense,
        BigDecimal monthBalance,
        BigDecimal monthVariation,
        List<TransactionResponse> recentTransactions,
        List<CategoryReportResponse> topCategories,
        List<FinancialGoalResponse> activeGoals
) {}
