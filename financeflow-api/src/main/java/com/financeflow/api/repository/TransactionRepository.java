package com.financeflow.api.repository;

import com.financeflow.api.domain.entity.Transaction;
import com.financeflow.api.domain.enums.TransactionType;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.data.jpa.repository.Query;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

public interface TransactionRepository
        extends JpaRepository<Transaction, Long>, JpaSpecificationExecutor<Transaction> {

    @Query("""
            SELECT COALESCE(SUM(t.amount), 0)
            FROM Transaction t
            WHERE t.type = :type AND t.status = com.financeflow.api.domain.enums.TransactionStatus.COMPLETED
            """)
    BigDecimal sumByType(TransactionType type);

    @Query("""
            SELECT COALESCE(SUM(t.amount), 0)
            FROM Transaction t
            WHERE t.type = :type
              AND t.status = com.financeflow.api.domain.enums.TransactionStatus.COMPLETED
              AND t.transactionDate BETWEEN :start AND :end
            """)
    BigDecimal sumByTypeAndPeriod(TransactionType type, LocalDate start, LocalDate end);

    @Query("""
            SELECT new com.financeflow.api.repository.projection.CategoryAggregate(
                t.category.id, t.category.name, t.category.color, SUM(t.amount), COUNT(t)
            )
            FROM Transaction t
            WHERE t.type = :type
              AND t.status = com.financeflow.api.domain.enums.TransactionStatus.COMPLETED
              AND t.transactionDate BETWEEN :start AND :end
            GROUP BY t.category.id, t.category.name, t.category.color
            ORDER BY SUM(t.amount) DESC
            """)
    List<com.financeflow.api.repository.projection.CategoryAggregate>
        aggregateByCategory(TransactionType type, LocalDate start, LocalDate end);

    @Query("""
            SELECT new com.financeflow.api.repository.projection.MonthlyAggregate(
                FUNCTION('YEAR', t.transactionDate),
                FUNCTION('MONTH', t.transactionDate),
                SUM(CASE WHEN t.type = com.financeflow.api.domain.enums.TransactionType.INCOME
                         THEN t.amount ELSE 0 END),
                SUM(CASE WHEN t.type = com.financeflow.api.domain.enums.TransactionType.EXPENSE
                         THEN t.amount ELSE 0 END)
            )
            FROM Transaction t
            WHERE t.status = com.financeflow.api.domain.enums.TransactionStatus.COMPLETED
              AND t.transactionDate BETWEEN :start AND :end
            GROUP BY FUNCTION('YEAR', t.transactionDate), FUNCTION('MONTH', t.transactionDate)
            ORDER BY FUNCTION('YEAR', t.transactionDate), FUNCTION('MONTH', t.transactionDate)
            """)
    List<com.financeflow.api.repository.projection.MonthlyAggregate>
        aggregateByMonth(LocalDate start, LocalDate end);

    @Query("SELECT MAX(t.amount) FROM Transaction t WHERE t.type = :type")
    BigDecimal maxByType(TransactionType type);
}
