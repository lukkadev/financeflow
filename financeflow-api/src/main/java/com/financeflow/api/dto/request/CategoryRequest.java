package com.financeflow.api.dto.request;

import com.financeflow.api.domain.enums.TransactionType;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

public record CategoryRequest(
        @NotBlank @Size(max = 60) String name,
        @Size(max = 30) String icon,
        @Pattern(regexp = "^#[0-9A-Fa-f]{6}$", message = "color must be a hex like #1E90FF")
        String color,
        TransactionType appliesTo
) {}
