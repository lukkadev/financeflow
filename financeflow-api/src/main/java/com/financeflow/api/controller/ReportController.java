package com.financeflow.api.controller;

import com.financeflow.api.domain.enums.TransactionType;
import com.financeflow.api.dto.response.CategoryReportResponse;
import com.financeflow.api.dto.response.EvolutionReportResponse;
import com.financeflow.api.dto.response.MonthlyReportResponse;
import com.financeflow.api.service.ReportService;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/api/v1/reports")
@RequiredArgsConstructor
@Tag(name = "Reports", description = "Financial reports and analytics")
public class ReportController {

    private final ReportService service;

    @GetMapping("/monthly")
    public ResponseEntity<MonthlyReportResponse> monthly(
            @RequestParam int year, @RequestParam int month) {
        return ResponseEntity.ok(service.monthlyReport(year, month));
    }

    @GetMapping("/yearly")
    public ResponseEntity<EvolutionReportResponse> yearly(@RequestParam int year) {
        LocalDate start = LocalDate.of(year, 1, 1);
        LocalDate end = LocalDate.of(year, 12, 31);
        return ResponseEntity.ok(service.evolutionReport(start, end));
    }

    @GetMapping("/categories")
    public ResponseEntity<List<CategoryReportResponse>> byCategory(
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate startDate,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate endDate,
            @RequestParam(defaultValue = "EXPENSE") TransactionType type) {
        return ResponseEntity.ok(service.categoryReport(startDate, endDate, type));
    }

    @GetMapping("/evolution")
    public ResponseEntity<EvolutionReportResponse> evolution(
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate startDate,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate endDate) {
        return ResponseEntity.ok(service.evolutionReport(startDate, endDate));
    }
}
