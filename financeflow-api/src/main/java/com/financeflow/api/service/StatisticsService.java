package com.financeflow.api.service;

import com.financeflow.api.domain.enums.TransactionType;
import com.financeflow.api.dto.response.StatisticsResponse;
import com.financeflow.api.repository.TransactionRepository;
import com.financeflow.api.repository.projection.CategoryAggregate;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.LocalDate;
import java.time.temporal.ChronoUnit;
import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class StatisticsService {

    private final TransactionRepository transactionRepository;

    public StatisticsResponse overall() {
        BigDecimal totalIncome = transactionRepository.sumByType(TransactionType.INCOME);
        BigDecimal totalExpense = transactionRepository.sumByType(TransactionType.EXPENSE);
        BigDecimal balance = totalIncome.subtract(totalExpense);

        LocalDate end = LocalDate.now();
        LocalDate start = end.minusMonths(12);
        long months = Math.max(ChronoUnit.MONTHS.between(start, end), 1);

        BigDecimal incomeYear = transactionRepository.sumByTypeAndPeriod(TransactionType.INCOME, start, end);
        BigDecimal expenseYear = transactionRepository.sumByTypeAndPeriod(TransactionType.EXPENSE, start, end);
        BigDecimal monthsBd = BigDecimal.valueOf(months);

        BigDecimal avgIncome = incomeYear.divide(monthsBd, 2, RoundingMode.HALF_UP);
        BigDecimal avgExpense = expenseYear.divide(monthsBd, 2, RoundingMode.HALF_UP);

        BigDecimal biggestIncome = nz(transactionRepository.maxByType(TransactionType.INCOME));
        BigDecimal biggestExpense = nz(transactionRepository.maxByType(TransactionType.EXPENSE));

        long totalTx = transactionRepository.count();

        String topExpense = topCategory(transactionRepository.aggregateByCategory(
                TransactionType.EXPENSE, start, end));
        String topIncome = topCategory(transactionRepository.aggregateByCategory(
                TransactionType.INCOME, start, end));

        return new StatisticsResponse(balance, totalIncome, totalExpense,
                avgIncome, avgExpense, biggestExpense, biggestIncome,
                totalTx, topExpense, topIncome);
    }

    private static BigDecimal nz(BigDecimal v) { return v == null ? BigDecimal.ZERO : v; }

    private static String topCategory(List<CategoryAggregate> list) {
        return list.isEmpty() ? null : list.get(0).categoryName();
    }
}
