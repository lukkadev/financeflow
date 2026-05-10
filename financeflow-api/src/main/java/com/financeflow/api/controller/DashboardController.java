package com.financeflow.api.controller;

import com.financeflow.api.domain.enums.GoalStatus;
import com.financeflow.api.domain.enums.TransactionType;
import com.financeflow.api.dto.mapper.FinancialGoalMapper;
import com.financeflow.api.dto.request.TransactionFilterRequest;
import com.financeflow.api.dto.response.DashboardResponse;
import com.financeflow.api.dto.response.MonthlyReportResponse;
import com.financeflow.api.dto.response.StatisticsResponse;
import com.financeflow.api.repository.FinancialGoalRepository;
import com.financeflow.api.service.ReportService;
import com.financeflow.api.service.StatisticsService;
import com.financeflow.api.service.TransactionService;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.LocalDate;
import java.time.YearMonth;

@RestController
@RequestMapping("/api/v1/dashboard")
@RequiredArgsConstructor
@Tag(name = "Dashboard")
public class DashboardController {

    private final TransactionService transactionService;
    private final ReportService reportService;
    private final StatisticsService statisticsService;
    private final FinancialGoalRepository goalRepository;
    private final FinancialGoalMapper goalMapper;

    @GetMapping
    public ResponseEntity<DashboardResponse> overview() {
        StatisticsResponse stats = statisticsService.overall();

        YearMonth now = YearMonth.now();
        MonthlyReportResponse current = reportService.monthlyReport(now.getYear(), now.getMonthValue());
        YearMonth previous = now.minusMonths(1);
        MonthlyReportResponse prev = reportService.monthlyReport(previous.getYear(), previous.getMonthValue());

        BigDecimal variation = prev.balance().compareTo(BigDecimal.ZERO) != 0
                ? current.balance().subtract(prev.balance())
                        .multiply(BigDecimal.valueOf(100))
                        .divide(prev.balance().abs(), 2, RoundingMode.HALF_UP)
                : BigDecimal.ZERO;

        var recent = transactionService.findAll(
                new TransactionFilterRequest(null, null, null, null, null, null, null, null, null),
                PageRequest.of(0, 5, Sort.by(Sort.Direction.DESC, "transactionDate"))
        ).getContent();

        var topCategories = reportService.categoryReport(
                LocalDate.now().minusDays(30), LocalDate.now(), TransactionType.EXPENSE)
                .stream().limit(5).toList();

        var goals = goalRepository.findAllByStatus(GoalStatus.IN_PROGRESS)
                .stream().map(goalMapper::toResponse).toList();

        return ResponseEntity.ok(new DashboardResponse(
                stats.currentBalance(),
                current.totalIncome(),
                current.totalExpense(),
                current.balance(),
                variation,
                recent,
                topCategories,
                goals
        ));
    }
}
