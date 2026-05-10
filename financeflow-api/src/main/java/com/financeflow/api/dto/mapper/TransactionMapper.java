package com.financeflow.api.dto.mapper;

import com.financeflow.api.domain.entity.Category;
import com.financeflow.api.domain.entity.Transaction;
import com.financeflow.api.dto.request.TransactionRequest;
import com.financeflow.api.dto.response.TransactionResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
public class TransactionMapper {

    private final CategoryMapper categoryMapper;

    public Transaction toEntity(TransactionRequest request, Category category) {
        return Transaction.builder()
                .title(request.title())
                .description(request.description())
                .type(request.type())
                .amount(request.amount())
                .category(category)
                .paymentMethod(request.paymentMethod())
                .status(request.status())
                .transactionDate(request.transactionDate())
                .build();
    }

    public void updateEntity(Transaction tx, TransactionRequest request, Category category) {
        tx.setTitle(request.title());
        tx.setDescription(request.description());
        tx.setType(request.type());
        tx.setAmount(request.amount());
        tx.setCategory(category);
        tx.setPaymentMethod(request.paymentMethod());
        tx.setStatus(request.status());
        tx.setTransactionDate(request.transactionDate());
    }

    public TransactionResponse toResponse(Transaction tx) {
        return new TransactionResponse(
                tx.getId(),
                tx.getTitle(),
                tx.getDescription(),
                tx.getType(),
                tx.getAmount(),
                categoryMapper.toResponse(tx.getCategory()),
                tx.getPaymentMethod(),
                tx.getStatus(),
                tx.getTransactionDate(),
                tx.getCreatedAt(),
                tx.getUpdatedAt()
        );
    }
}
