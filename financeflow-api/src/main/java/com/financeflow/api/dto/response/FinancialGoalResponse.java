package com.financeflow.api.dto.response;

import com.financeflow.api.domain.enums.GoalStatus;

import java.math.BigDecimal;
import java.time.LocalDate;

public record FinancialGoalResponse(
        Long id,
        String name,
        String description,
        BigDecimal targetAmount,
        BigDecimal currentAmount,
        BigDecimal progressPercentage,
        LocalDate deadline,
        Long daysRemaining,
        CategoryResponse category,
        GoalStatus status
) {}
