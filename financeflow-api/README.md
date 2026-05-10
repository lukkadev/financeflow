# 💰 FinanceFlow API

API REST de controle financeiro pessoal desenvolvida com Java e Spring Boot.

O projeto surgiu como forma de praticar arquitetura backend moderna, modelagem de dados, relatórios financeiros e organização de regras de negócio em uma aplicação mais próxima de um sistema real.

---

# 🚀 Tecnologias usadas

* Java 21
* Spring Boot 3
* MySQL
* Flyway
* Spring Data JPA
* Lombok
* Swagger/OpenAPI
* Maven

---

# 📌 O que o projeto faz

* Cadastro de receitas e despesas
* Categorias financeiras
* Metas de economia
* Dashboard com estatísticas
* Relatórios financeiros
* Filtros e paginação
* Documentação automática da API
* Auditoria de criação e atualização

---

# 🛠 Rodando localmente

### Subindo o banco

A partir da raiz do repositório:

```bash
docker compose up -d
```

### Rodando a aplicação

```bash
mvn spring-boot:run
```

---

# 🔗 Endpoints úteis

| Endpoint               | Descrição              |
| ---------------------- | ---------------------- |
| `/swagger-ui.html`     | Documentação Swagger   |
| `/actuator/health`     | Health check           |
| `/api/v1/transactions` | CRUD de transações     |
| `/api/v1/reports/*`    | Relatórios financeiros |
| `/api/v1/goals`        | Metas financeiras      |

---

# 🧠 Algumas decisões do projeto

* Uso de `BigDecimal` em operações monetárias
* Flyway para versionamento do banco
* DTOs separados das entidades
* Specifications para filtros dinâmicos
* Estrutura separada em controller, service e repository

---

# 🔮 Melhorias futuras

* Autenticação JWT
* Importação de OFX/CSV
* Transações recorrentes
* Redis
* Exportação em PDF
* Integração Open Finance