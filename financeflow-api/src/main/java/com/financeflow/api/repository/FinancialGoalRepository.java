package com.financeflow.api.repository;

import com.financeflow.api.domain.entity.FinancialGoal;
import com.financeflow.api.domain.enums.GoalStatus;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface FinancialGoalRepository extends JpaRepository<FinancialGoal, Long> {
    List<FinancialGoal> findAllByStatus(GoalStatus status);
}
