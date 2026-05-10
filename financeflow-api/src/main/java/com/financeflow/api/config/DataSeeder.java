package com.financeflow.api.config;

import com.financeflow.api.domain.entity.Transaction;
import com.financeflow.api.domain.enums.PaymentMethod;
import com.financeflow.api.domain.enums.TransactionStatus;
import com.financeflow.api.domain.enums.TransactionType;
import com.financeflow.api.repository.CategoryRepository;
import com.financeflow.api.repository.TransactionRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Profile;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.Random;

@Component
@Profile("dev")
@RequiredArgsConstructor
public class DataSeeder implements CommandLineRunner {

    private final TransactionRepository transactionRepository;
    private final CategoryRepository categoryRepository;

    @Override
    public void run(String... args) {
        if (transactionRepository.count() > 0) return;

        var salario = categoryRepository.findByNameIgnoreCase("Salario").orElseThrow();
        var alimentacao = categoryRepository.findByNameIgnoreCase("Alimentacao").orElseThrow();
        var transporte = categoryRepository.findByNameIgnoreCase("Transporte").orElseThrow();
        var moradia = categoryRepository.findByNameIgnoreCase("Moradia").orElseThrow();
        var lazer = categoryRepository.findByNameIgnoreCase("Lazer").orElseThrow();

        Random rand = new Random(42);
        LocalDate today = LocalDate.now();

        for (int monthsBack = 0; monthsBack < 6; monthsBack++) {
            LocalDate base = today.minusMonths(monthsBack).withDayOfMonth(5);

            transactionRepository.save(Transaction.builder()
                    .title("Salario mensal").description("Pagamento mensal")
                    .type(TransactionType.INCOME).amount(new BigDecimal("8500.00"))
                    .category(salario).paymentMethod(PaymentMethod.BANK_TRANSFER)
                    .status(TransactionStatus.COMPLETED).transactionDate(base).build());

            transactionRepository.save(Transaction.builder()
                    .title("Aluguel").description("Aluguel do apartamento")
                    .type(TransactionType.EXPENSE).amount(new BigDecimal("2200.00"))
                    .category(moradia).paymentMethod(PaymentMethod.BANK_TRANSFER)
                    .status(TransactionStatus.COMPLETED).transactionDate(base.plusDays(2)).build());

            for (int i = 0; i < 8; i++) {
                transactionRepository.save(Transaction.builder()
                        .title("Mercado").type(TransactionType.EXPENSE)
                        .amount(new BigDecimal(80 + rand.nextInt(220)))
                        .category(alimentacao).paymentMethod(PaymentMethod.CREDIT_CARD)
                        .status(TransactionStatus.COMPLETED)
                        .transactionDate(base.plusDays(rand.nextInt(25))).build());
            }

            for (int i = 0; i < 5; i++) {
                transactionRepository.save(Transaction.builder()
                        .title("Uber").type(TransactionType.EXPENSE)
                        .amount(new BigDecimal(15 + rand.nextInt(50)))
                        .category(transporte).paymentMethod(PaymentMethod.PIX)
                        .status(TransactionStatus.COMPLETED)
                        .transactionDate(base.plusDays(rand.nextInt(28))).build());
            }

            transactionRepository.save(Transaction.builder()
                    .title("Cinema e jantar").type(TransactionType.EXPENSE)
                    .amount(new BigDecimal("180.00"))
                    .category(lazer).paymentMethod(PaymentMethod.CREDIT_CARD)
                    .status(TransactionStatus.COMPLETED)
                    .transactionDate(base.plusDays(15)).build());
        }
    }
}
