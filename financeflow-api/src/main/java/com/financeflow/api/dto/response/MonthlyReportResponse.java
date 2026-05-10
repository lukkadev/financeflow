package com.financeflow.api.dto.response;

import java.math.BigDecimal;
import java.util.List;

public record MonthlyReportResponse(
        int year,
        int month,
        BigDecimal totalIncome,
        BigDecimal totalExpense,
        BigDecimal balance,
        BigDecimal averageDailyExpense,
        List<CategoryReportResponse> expenseByCategory,
        List<CategoryReportResponse> incomeByCategory
) {}
