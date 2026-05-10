# 🌐 FinanceFlow Web

Frontend da FinanceFlow, desenvolvido com React + TypeScript.

A ideia do projeto foi criar uma interface moderna para controle financeiro pessoal, focando em dashboard, visualização de dados e experiência do usuário.

---

# 🚀 Tecnologias

* React 18
* TypeScript
* Vite
* TailwindCSS
* TanStack Query
* Axios
* React Hook Form
* Zod
* Recharts

---

# 📌 Funcionalidades

* Dashboard financeiro
* Gráficos de gastos e evolução
* CRUD de transações
* Filtros e busca
* Relatórios mensais
* Metas financeiras
* Dark mode
* Layout responsivo

---

# 🛠 Como rodar

> Requer Node 20+ e a API rodando localmente.

```bash
npm install
npm run dev
```

Aplicação disponível em:

```txt
http://localhost:5173
```

---

# 📂 Estrutura do projeto

```txt
src/
├── components/
├── hooks/
├── lib/
├── pages/
├── types/
├── App.tsx
└── main.tsx
```

---

# 🧠 Algumas decisões do projeto

* TanStack Query para cache e sincronização de dados
* React Hook Form + Zod para formulários
* TailwindCSS para estilização rápida e consistente
* Estrutura separada por páginas, componentes e hooks
* Tema dark persistido no navegador

---

# 🔮 Melhorias futuras

* Login/autenticação
* Dashboard mais customizável
* Exportação de relatórios
* PWA/mobile
* Testes E2E
* Notificações