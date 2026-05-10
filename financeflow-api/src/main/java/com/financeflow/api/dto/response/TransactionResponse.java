package com.financeflow.api.dto.response;

import com.financeflow.api.domain.enums.PaymentMethod;
import com.financeflow.api.domain.enums.TransactionStatus;
import com.financeflow.api.domain.enums.TransactionType;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.OffsetDateTime;

public record TransactionResponse(
        Long id,
        String title,
        String description,
        TransactionType type,
        BigDecimal amount,
        CategoryResponse category,
        PaymentMethod paymentMethod,
        TransactionStatus status,
        LocalDate transactionDate,
        OffsetDateTime createdAt,
        OffsetDateTime updatedAt
) {}
