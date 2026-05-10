package com.financeflow.api.dto.request;

import jakarta.validation.constraints.*;

import java.math.BigDecimal;
import java.time.LocalDate;

public record FinancialGoalRequest(
        @NotBlank @Size(max = 120) String name,
        @Size(max = 500) String description,
        @NotNull @DecimalMin("0.01") BigDecimal targetAmount,
        @DecimalMin("0.00") BigDecimal currentAmount,
        @NotNull @Future LocalDate deadline,
        Long categoryId
) {}
