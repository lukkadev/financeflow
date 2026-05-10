package com.financeflow.api.service;

import com.financeflow.api.domain.entity.Category;
import com.financeflow.api.domain.entity.Transaction;
import com.financeflow.api.dto.mapper.TransactionMapper;
import com.financeflow.api.dto.request.TransactionFilterRequest;
import com.financeflow.api.dto.request.TransactionRequest;
import com.financeflow.api.dto.response.TransactionResponse;
import com.financeflow.api.exception.ResourceNotFoundException;
import com.financeflow.api.repository.TransactionRepository;
import com.financeflow.api.repository.specification.TransactionSpecification;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
@Transactional
public class TransactionService {

    private final TransactionRepository repository;
    private final TransactionMapper mapper;
    private final CategoryService categoryService;

    @Transactional(readOnly = true)
    public Page<TransactionResponse> findAll(TransactionFilterRequest filter, Pageable pageable) {
        return repository.findAll(TransactionSpecification.withFilter(filter), pageable)
                .map(mapper::toResponse);
    }

    @Transactional(readOnly = true)
    public TransactionResponse findById(Long id) {
        return mapper.toResponse(getOrThrow(id));
    }

    public TransactionResponse create(TransactionRequest request) {
        Category category = categoryService.getOrThrow(request.categoryId());
        Transaction tx = mapper.toEntity(request, category);
        return mapper.toResponse(repository.save(tx));
    }

    public TransactionResponse update(Long id, TransactionRequest request) {
        Transaction tx = getOrThrow(id);
        Category category = categoryService.getOrThrow(request.categoryId());
        mapper.updateEntity(tx, request, category);
        return mapper.toResponse(repository.save(tx));
    }

    public void delete(Long id) {
        repository.delete(getOrThrow(id));
    }

    private Transaction getOrThrow(Long id) {
        return repository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Transaction not found: " + id));
    }
}
