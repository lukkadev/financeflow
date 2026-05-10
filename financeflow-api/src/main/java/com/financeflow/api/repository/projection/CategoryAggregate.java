package com.financeflow.api.repository.projection;

import java.math.BigDecimal;

public record CategoryAggregate(
        Long categoryId,
        String categoryName,
        String color,
        BigDecimal total,
        Long transactionCount
) {}
