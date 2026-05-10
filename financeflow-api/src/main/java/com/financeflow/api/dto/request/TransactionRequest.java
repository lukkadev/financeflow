package com.financeflow.api.dto.request;

import com.financeflow.api.domain.enums.PaymentMethod;
import com.financeflow.api.domain.enums.TransactionStatus;
import com.financeflow.api.domain.enums.TransactionType;
import jakarta.validation.constraints.*;

import java.math.BigDecimal;
import java.time.LocalDate;

public record TransactionRequest(
        @NotBlank @Size(max = 120) String title,
        @Size(max = 500) String description,
        @NotNull TransactionType type,
        @NotNull @DecimalMin(value = "0.01", message = "amount must be greater than zero")
        BigDecimal amount,
        @NotNull Long categoryId,
        @NotNull PaymentMethod paymentMethod,
        @NotNull TransactionStatus status,
        @NotNull @PastOrPresent LocalDate transactionDate
) {}
