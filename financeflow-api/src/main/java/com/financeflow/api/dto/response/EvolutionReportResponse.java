package com.financeflow.api.dto.response;

import java.math.BigDecimal;
import java.util.List;

public record EvolutionReportResponse(
        List<EvolutionPoint> points,
        BigDecimal openingBalance,
        BigDecimal closingBalance
) {
    public record EvolutionPoint(
            String period,
            BigDecimal income,
            BigDecimal expense,
            BigDecimal balance,
            BigDecimal accumulated
    ) {}
}
