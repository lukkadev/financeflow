package com.financeflow.api.controller;

import com.financeflow.api.dto.response.StatisticsResponse;
import com.financeflow.api.service.StatisticsService;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/v1/statistics")
@RequiredArgsConstructor
@Tag(name = "Statistics")
public class StatisticsController {

    private final StatisticsService service;

    @GetMapping
    public ResponseEntity<StatisticsResponse> overall() {
        return ResponseEntity.ok(service.overall());
    }
}
