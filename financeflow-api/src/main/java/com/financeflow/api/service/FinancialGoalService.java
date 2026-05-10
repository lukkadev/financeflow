package com.financeflow.api.service;

import com.financeflow.api.domain.entity.Category;
import com.financeflow.api.domain.entity.FinancialGoal;
import com.financeflow.api.domain.enums.GoalStatus;
import com.financeflow.api.dto.mapper.FinancialGoalMapper;
import com.financeflow.api.dto.request.FinancialGoalRequest;
import com.financeflow.api.dto.response.FinancialGoalResponse;
import com.financeflow.api.exception.ResourceNotFoundException;
import com.financeflow.api.repository.FinancialGoalRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional
public class FinancialGoalService {

    private final FinancialGoalRepository repository;
    private final FinancialGoalMapper mapper;
    private final CategoryService categoryService;

    @Transactional(readOnly = true)
    public List<FinancialGoalResponse> findAll() {
        return repository.findAll().stream().map(mapper::toResponse).toList();
    }

    @Transactional(readOnly = true)
    public FinancialGoalResponse findById(Long id) {
        return mapper.toResponse(getOrThrow(id));
    }

    public FinancialGoalResponse create(FinancialGoalRequest request) {
        Category category = request.categoryId() != null
                ? categoryService.getOrThrow(request.categoryId()) : null;
        return mapper.toResponse(repository.save(mapper.toEntity(request, category)));
    }

    public FinancialGoalResponse update(Long id, FinancialGoalRequest request) {
        FinancialGoal goal = getOrThrow(id);
        Category category = request.categoryId() != null
                ? categoryService.getOrThrow(request.categoryId()) : null;
        mapper.updateEntity(goal, request, category);
        return mapper.toResponse(repository.save(goal));
    }

    public FinancialGoalResponse contribute(Long id, BigDecimal amount) {
        FinancialGoal goal = getOrThrow(id);
        goal.setCurrentAmount(goal.getCurrentAmount().add(amount));
        if (goal.getCurrentAmount().compareTo(goal.getTargetAmount()) >= 0) {
            goal.setStatus(GoalStatus.COMPLETED);
        }
        return mapper.toResponse(repository.save(goal));
    }

    public void delete(Long id) {
        repository.delete(getOrThrow(id));
    }

    private FinancialGoal getOrThrow(Long id) {
        return repository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Goal not found: " + id));
    }
}
