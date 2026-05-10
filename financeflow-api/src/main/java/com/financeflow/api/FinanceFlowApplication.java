package com.financeflow.api;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.data.jpa.repository.config.EnableJpaAuditing;

@SpringBootApplication
@EnableJpaAuditing
public class FinanceFlowApplication {
    public static void main(String[] args) {
        SpringApplication.run(FinanceFlowApplication.class, args);
    }
}
