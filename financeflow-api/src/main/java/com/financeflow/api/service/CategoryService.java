package com.financeflow.api.service;

import com.financeflow.api.domain.entity.Category;
import com.financeflow.api.dto.mapper.CategoryMapper;
import com.financeflow.api.dto.request.CategoryRequest;
import com.financeflow.api.dto.response.CategoryResponse;
import com.financeflow.api.exception.BusinessException;
import com.financeflow.api.exception.ResourceNotFoundException;
import com.financeflow.api.repository.CategoryRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional
public class CategoryService {

    private final CategoryRepository repository;
    private final CategoryMapper mapper;

    @Transactional(readOnly = true)
    public List<CategoryResponse> findAll() {
        return repository.findAll().stream().map(mapper::toResponse).toList();
    }

    @Transactional(readOnly = true)
    public CategoryResponse findById(Long id) {
        return mapper.toResponse(getOrThrow(id));
    }

    public CategoryResponse create(CategoryRequest request) {
        if (repository.existsByNameIgnoreCase(request.name())) {
            throw new BusinessException("Category with name '" + request.name() + "' already exists");
        }
        return mapper.toResponse(repository.save(mapper.toEntity(request)));
    }

    public CategoryResponse update(Long id, CategoryRequest request) {
        Category category = getOrThrow(id);
        mapper.updateEntity(category, request);
        return mapper.toResponse(repository.save(category));
    }

    public void delete(Long id) {
        Category category = getOrThrow(id);
        category.setActive(false);
        repository.save(category);
    }

    public Category getOrThrow(Long id) {
        return repository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Category not found: " + id));
    }
}
