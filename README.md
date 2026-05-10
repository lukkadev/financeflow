# 💸 FinanceFlow

Projeto de controle financeiro pessoal feito pra estudar arquitetura fullstack na prática.
Backend em **Java 21 + Spring Boot 3** e frontend em **React 18 + TypeScript + Vite**.

```txt
financeflow/
├── financeflow-api/    → API REST (Java + Spring Boot)
├── financeflow-web/    → Frontend (React + Vite)
└── docker-compose.yml  → MySQL + Adminer pro ambiente local
```

---

## 🧰 Pré-requisitos

* Java 21
* Maven 3.9+
* Node 20+
* Docker

---

## 🚀 Rodando o projeto

### 1. Suba o banco

Na raiz do projeto:

```bash
docker compose up -d
```

Sobe o MySQL na porta `3306` e o Adminer em [http://localhost:8081](http://localhost:8081).

### 2. Inicie a API

```bash
cd financeflow-api
mvn spring-boot:run
```

API em [http://localhost:8080](http://localhost:8080) · Swagger em [http://localhost:8080/swagger-ui.html](http://localhost:8080/swagger-ui.html).

### 3. Inicie o frontend

```bash
cd financeflow-web
npm install
npm run dev
```

Frontend em [http://localhost:5173](http://localhost:5173).

> O Vite já tá configurado pra fazer proxy de `/api` pra `http://localhost:8080`, então não tem dor de cabeça com CORS em dev.

---

## 🛠 Stack

### Backend
* Java 21, Spring Boot 3
* Spring Data JPA, Flyway
* MySQL
* Swagger / OpenAPI

### Frontend
* React 18, TypeScript, Vite
* TailwindCSS
* TanStack Query, Axios
* React Hook Form + Zod
* Recharts

---

## 📌 Funcionalidades

### API
* CRUD de transações com filtros e paginação
* Categorias financeiras
* Metas de economia
* Relatórios mensais e anuais
* Dashboard consolidado
* Validação e tratamento global de exceções
* Documentação Swagger

### Frontend
* Dashboard com gráficos
* Receitas, despesas, busca e filtros
* Modais de criação e edição
* Página de relatórios
* Metas com progresso visual
* Dark mode persistido

---

## ⚙️ Detalhes

* Frontend consome a API via Axios + TanStack Query
* Flyway versiona o schema do banco
* Profile `dev` já carrega dados fictícios
* Proxy do Vite evita CORS em desenvolvimento

---

## 🔮 Ideias futuras

* Login com JWT
* Importação OFX/CSV
* Transações recorrentes
* Cache com Redis
* Testes E2E
* Deploy completo
