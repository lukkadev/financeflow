package com.financeflow.api.repository.specification;

import com.financeflow.api.domain.entity.Transaction;
import com.financeflow.api.dto.request.TransactionFilterRequest;
import jakarta.persistence.criteria.Predicate;
import org.springframework.data.jpa.domain.Specification;

import java.util.ArrayList;
import java.util.List;

public class TransactionSpecification {

    private TransactionSpecification() {}

    public static Specification<Transaction> withFilter(TransactionFilterRequest f) {
        return (root, query, cb) -> {
            List<Predicate> predicates = new ArrayList<>();

            if (f.type() != null) predicates.add(cb.equal(root.get("type"), f.type()));
            if (f.status() != null) predicates.add(cb.equal(root.get("status"), f.status()));
            if (f.paymentMethod() != null) predicates.add(cb.equal(root.get("paymentMethod"), f.paymentMethod()));
            if (f.categoryId() != null) predicates.add(cb.equal(root.get("category").get("id"), f.categoryId()));

            if (f.startDate() != null && f.endDate() != null) {
                predicates.add(cb.between(root.get("transactionDate"), f.startDate(), f.endDate()));
            } else if (f.startDate() != null) {
                predicates.add(cb.greaterThanOrEqualTo(root.get("transactionDate"), f.startDate()));
            } else if (f.endDate() != null) {
                predicates.add(cb.lessThanOrEqualTo(root.get("transactionDate"), f.endDate()));
            }

            if (f.minAmount() != null) predicates.add(cb.greaterThanOrEqualTo(root.get("amount"), f.minAmount()));
            if (f.maxAmount() != null) predicates.add(cb.lessThanOrEqualTo(root.get("amount"), f.maxAmount()));

            if (f.search() != null && !f.search().isBlank()) {
                String like = "%" + f.search().toLowerCase() + "%";
                predicates.add(cb.or(
                        cb.like(cb.lower(root.get("title")), like),
                        cb.like(cb.lower(root.get("description")), like)
                ));
            }

            return cb.and(predicates.toArray(new Predicate[0]));
        };
    }
}
