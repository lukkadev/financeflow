package com.financeflow.api.dto.response;

import java.math.BigDecimal;

public record CategoryReportResponse(
        Long categoryId,
        String categoryName,
        String color,
        BigDecimal total,
        BigDecimal percentage,
        long transactionCount
) {}
