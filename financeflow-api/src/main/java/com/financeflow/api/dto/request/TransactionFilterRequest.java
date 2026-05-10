package com.financeflow.api.dto.request;

import com.financeflow.api.domain.enums.PaymentMethod;
import com.financeflow.api.domain.enums.TransactionStatus;
import com.financeflow.api.domain.enums.TransactionType;

import java.math.BigDecimal;
import java.time.LocalDate;

public record TransactionFilterRequest(
        TransactionType type,
        TransactionStatus status,
        PaymentMethod paymentMethod,
        Long categoryId,
        LocalDate startDate,
        LocalDate endDate,
        BigDecimal minAmount,
        BigDecimal maxAmount,
        String search
) {}
