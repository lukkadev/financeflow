package com.financeflow.api.service;

import com.financeflow.api.domain.enums.TransactionType;
import com.financeflow.api.dto.response.CategoryReportResponse;
import com.financeflow.api.dto.response.EvolutionReportResponse;
import com.financeflow.api.dto.response.MonthlyReportResponse;
import com.financeflow.api.repository.TransactionRepository;
import com.financeflow.api.repository.projection.CategoryAggregate;
import com.financeflow.api.repository.projection.MonthlyAggregate;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.LocalDate;
import java.time.YearMonth;
import java.util.ArrayList;
import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class ReportService {

    private final TransactionRepository transactionRepository;

    public MonthlyReportResponse monthlyReport(int year, int month) {
        YearMonth ym = YearMonth.of(year, month);
        LocalDate start = ym.atDay(1);
        LocalDate end = ym.atEndOfMonth();

        BigDecimal income = transactionRepository.sumByTypeAndPeriod(TransactionType.INCOME, start, end);
        BigDecimal expense = transactionRepository.sumByTypeAndPeriod(TransactionType.EXPENSE, start, end);
        BigDecimal balance = income.subtract(expense);

        BigDecimal averageDaily = expense.divide(
                BigDecimal.valueOf(ym.lengthOfMonth()), 2, RoundingMode.HALF_UP);

        List<CategoryReportResponse> expenseByCategory = mapAggregates(
                transactionRepository.aggregateByCategory(TransactionType.EXPENSE, start, end), expense);
        List<CategoryReportResponse> incomeByCategory = mapAggregates(
                transactionRepository.aggregateByCategory(TransactionType.INCOME, start, end), income);

        return new MonthlyReportResponse(year, month, income, expense, balance,
                averageDaily, expenseByCategory, incomeByCategory);
    }

    public List<CategoryReportResponse> categoryReport(LocalDate start, LocalDate end, TransactionType type) {
        BigDecimal total = transactionRepository.sumByTypeAndPeriod(type, start, end);
        return mapAggregates(transactionRepository.aggregateByCategory(type, start, end), total);
    }

    public EvolutionReportResponse evolutionReport(LocalDate start, LocalDate end) {
        List<MonthlyAggregate> aggregates = transactionRepository.aggregateByMonth(start, end);

        BigDecimal accumulated = BigDecimal.ZERO;
        List<EvolutionReportResponse.EvolutionPoint> points = new ArrayList<>();
        for (MonthlyAggregate a : aggregates) {
            BigDecimal balance = a.income().subtract(a.expense());
            accumulated = accumulated.add(balance);
            points.add(new EvolutionReportResponse.EvolutionPoint(
                    "%04d-%02d".formatted(a.year(), a.month()),
                    a.income(), a.expense(), balance, accumulated));
        }
        return new EvolutionReportResponse(points, BigDecimal.ZERO, accumulated);
    }

    private List<CategoryReportResponse> mapAggregates(List<CategoryAggregate> aggregates, BigDecimal total) {
        return aggregates.stream().map(a -> {
            BigDecimal pct = total.compareTo(BigDecimal.ZERO) > 0
                    ? a.total().multiply(BigDecimal.valueOf(100))
                            .divide(total, 2, RoundingMode.HALF_UP)
                    : BigDecimal.ZERO;
            return new CategoryReportResponse(
                    a.categoryId(), a.categoryName(), a.color(), a.total(), pct, a.transactionCount());
        }).toList();
    }
}
