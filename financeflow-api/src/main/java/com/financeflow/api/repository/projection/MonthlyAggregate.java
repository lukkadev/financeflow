package com.financeflow.api.repository.projection;

import java.math.BigDecimal;

public record MonthlyAggregate(
        Integer year,
        Integer month,
        BigDecimal income,
        BigDecimal expense
) {}
