package com.financeflow.api.controller;

import com.financeflow.api.dto.request.FinancialGoalRequest;
import com.financeflow.api.dto.response.FinancialGoalResponse;
import com.financeflow.api.service.FinancialGoalService;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import jakarta.validation.constraints.DecimalMin;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.net.URI;
import java.util.List;

@RestController
@RequestMapping("/api/v1/goals")
@RequiredArgsConstructor
@Tag(name = "Financial Goals")
public class FinancialGoalController {

    private final FinancialGoalService service;

    @GetMapping
    public ResponseEntity<List<FinancialGoalResponse>> list() {
        return ResponseEntity.ok(service.findAll());
    }

    @GetMapping("/{id}")
    public ResponseEntity<FinancialGoalResponse> findById(@PathVariable Long id) {
        return ResponseEntity.ok(service.findById(id));
    }

    @PostMapping
    public ResponseEntity<FinancialGoalResponse> create(@Valid @RequestBody FinancialGoalRequest request) {
        FinancialGoalResponse response = service.create(request);
        return ResponseEntity.created(URI.create("/api/v1/goals/" + response.id())).body(response);
    }

    @PutMapping("/{id}")
    public ResponseEntity<FinancialGoalResponse> update(
            @PathVariable Long id, @Valid @RequestBody FinancialGoalRequest request) {
        return ResponseEntity.ok(service.update(id, request));
    }

    @PostMapping("/{id}/contributions")
    public ResponseEntity<FinancialGoalResponse> contribute(
            @PathVariable Long id, @RequestParam @DecimalMin("0.01") BigDecimal amount) {
        return ResponseEntity.ok(service.contribute(id, amount));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        service.delete(id);
        return ResponseEntity.noContent().build();
    }
}
