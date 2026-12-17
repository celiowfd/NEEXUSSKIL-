# 04-data — Modelo de Dados e Persistência (MySQL Hostinger)

- **SGBD:** MySQL / MariaDB (Hostinger H1) com chaves primárias UUID/ULID e `tenant_id` indexado em todas as tabelas de domínio.
- **Isolamento:** Como MySQL não possui RLS nativo equivalente ao PostgreSQL, todo repositório exige `tenant_id` obrigatório derivado da sessão server-side, queries parametrizadas e testes negativos de isolamento.
- **Tabelas Base:** `tenants`, `nuclei`, `users`, `students`, `guardians`, `student_guardians`, `graduations`, `student_graduations`, `class_groups`, `attendances`, `invoices`, `payments`, `audit_logs`.
- **Migrações:** Versionadas e compatíveis (expand/contract), testadas localmente antes de staging.
- **Retenção & LGPD:** `audit_logs` imutáveis; dados de alunos/responsáveis com política de retenção e anonimização sob solicitação.
