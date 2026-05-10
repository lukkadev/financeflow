package com.financeflow.api.dto.mapper;

import com.financeflow.api.domain.entity.Category;
import com.financeflow.api.domain.entity.FinancialGoal;
import com.financeflow.api.domain.enums.GoalStatus;
import com.financeflow.api.dto.request.FinancialGoalRequest;
import com.financeflow.api.dto.response.FinancialGoalResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.LocalDate;
import java.time.temporal.ChronoUnit;
import java.util.Optional;

@Component
@RequiredArgsConstructor
public class FinancialGoalMapper {

    private final CategoryMapper categoryMapper;

    public FinancialGoal toEntity(FinancialGoalRequest request, Category category) {
        return FinancialGoal.builder()
                .name(request.name())
                .description(request.description())
                .targetAmount(request.targetAmount())
                .currentAmount(Optional.ofNullable(request.currentAmount()).orElse(BigDecimal.ZERO))
                .deadline(request.deadline())
                .category(category)
                .status(GoalStatus.IN_PROGRESS)
                .build();
    }

    public void updateEntity(FinancialGoal goal, FinancialGoalRequest request, Category category) {
        goal.setName(request.name());
        goal.setDescription(request.description());
        goal.setTargetAmount(request.targetAmount());
        if (request.currentAmount() != null) goal.setCurrentAmount(request.currentAmount());
        goal.setDeadline(request.deadline());
        goal.setCategory(category);
    }

    public FinancialGoalResponse toResponse(FinancialGoal goal) {
        BigDecimal progress = goal.getTargetAmount().compareTo(BigDecimal.ZERO) > 0
                ? goal.getCurrentAmount()
                    .multiply(BigDecimal.valueOf(100))
                    .divide(goal.getTargetAmount(), 2, RoundingMode.HALF_UP)
                : BigDecimal.ZERO;

        long daysRemaining = ChronoUnit.DAYS.between(LocalDate.now(), goal.getDeadline());

        return new FinancialGoalResponse(
                goal.getId(),
                goal.getName(),
                goal.getDescription(),
                goal.getTargetAmount(),
                goal.getCurrentAmount(),
                progress,
                goal.getDeadline(),
                Math.max(daysRemaining, 0),
                goal.getCategory() != null ? categoryMapper.toResponse(goal.getCategory()) : null,
                goal.getStatus()
        );
    }
}
