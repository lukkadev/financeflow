package com.financeflow.api.dto.mapper;

import com.financeflow.api.domain.entity.Category;
import com.financeflow.api.dto.request.CategoryRequest;
import com.financeflow.api.dto.response.CategoryResponse;
import org.springframework.stereotype.Component;

@Component
public class CategoryMapper {

    public Category toEntity(CategoryRequest request) {
        return Category.builder()
                .name(request.name())
                .icon(request.icon())
                .color(request.color())
                .appliesTo(request.appliesTo())
                .active(true)
                .build();
    }

    public CategoryResponse toResponse(Category category) {
        return new CategoryResponse(
                category.getId(),
                category.getName(),
                category.getIcon(),
                category.getColor(),
                category.getAppliesTo(),
                category.isActive()
        );
    }

    public void updateEntity(Category category, CategoryRequest request) {
        category.setName(request.name());
        category.setIcon(request.icon());
        category.setColor(request.color());
        category.setAppliesTo(request.appliesTo());
    }
}
