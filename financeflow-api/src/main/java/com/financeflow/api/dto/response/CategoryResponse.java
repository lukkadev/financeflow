package com.financeflow.api.dto.response;

import com.financeflow.api.domain.enums.TransactionType;

public record CategoryResponse(
        Long id,
        String name,
        String icon,
        String color,
        TransactionType appliesTo,
        boolean active
) {}
