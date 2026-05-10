package com.financeflow.api.dto.response;

import java.math.BigDecimal;

public record StatisticsResponse(
        BigDecimal currentBalance,
        BigDecimal totalIncome,
        BigDecimal totalExpense,
        BigDecimal averageMonthlyIncome,
        BigDecimal averageMonthlyExpense,
        BigDecimal biggestExpense,
        BigDecimal biggestIncome,
        long totalTransactions,
        String topExpenseCategory,
        String topIncomeCategory
) {}
