package com.financeflow.api.config;

import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.info.Contact;
import io.swagger.v3.oas.models.info.Info;
import io.swagger.v3.oas.models.info.License;
import io.swagger.v3.oas.models.servers.Server;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.util.List;

@Configuration
public class OpenApiConfig {

    @Bean
    public OpenAPI financeFlowOpenAPI() {
        return new OpenAPI()
                .info(new Info()
                        .title("FinanceFlow API")
                        .version("1.0.0")
                        .description("Personal finance management API. Manage income, expenses, categories, goals, and rich financial reports.")
                        .contact(new Contact().name("FinanceFlow").email("contact@financeflow.app"))
                        .license(new License().name("MIT").url("https://opensource.org/licenses/MIT")))
                .servers(List.of(
                        new Server().url("http://localhost:8080").description("Local"),
                        new Server().url("https://api.financeflow.app").description("Production")));
    }
}
