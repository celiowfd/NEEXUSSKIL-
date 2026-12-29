# 04-data — Modelo de Dados e Persistência (MySQL Hostinger)

- **SGBD:** MySQL / MariaDB (Hostinger H1) com chaves primárias UUID/ULID e `tenant_id` indexado em todas as tabelas de domínio.
- **Isolamento:** Como MySQL não possui RLS nativo equivalente ao PostgreSQL, todo repositório exige `tenant_id` obrigatório derivado da sessão server-side, queries parametrizadas e testes negativos de isolamento.
- **Tabelas Base:** `tenants`, `nuclei`, `users`, `students`, `guardians`, `student_guardians`, `graduations`, `student_graduations`, `class_groups`, `attendances`, `invoices`, `payments`, `audit_logs`.
- **Migrações:** Versionadas e compatíveis (expand/contract), testadas localmente antes de staging.
- **Retenção & LGPD:** `audit_logs` imutáveis; dados de alunos/responsáveis com política de retenção e anonimização sob solicitação.

## F03 — Schema base (proposto, sem migration executada)
> Alinhar com ADR-004/MOD-001. Tipos/índices finais dependem do adapter de auth escolhido.

### tenants
- `id` (PK, ULID/UUID), `name`, `slug` (unique), `status`, `created_at`, `updated_at`.

### users
- `id` (PK), `email` (unique), `name`, `status`, `created_at`, `updated_at`.

### tenant_memberships
- `id` (PK), `tenant_id` (FK tenants), `user_id` (FK users), `role` (`admin_tenant|operador|responsavel`), `status`, `created_at`.
- UK: (`tenant_id`,`user_id`), IDX: (`user_id`), (`tenant_id`,`role`).

### auth_accounts / sessions (Auth.js adapter)
- Campos mínimos exigidos pelo adapter escolhido; vincular `user_id`; tokens/segredos nunca em log.
- Sessão deve permitir resolver `active_tenant_id` de forma segura (membership validada no servidor).

### nuclei
- `id` (PK), `tenant_id` (FK), `name`, `city`, `status`, `created_at`, `updated_at`.
- IDX: (`tenant_id`,`name`).

### audit_logs
- `id` (PK), `tenant_id` (FK nullable só para eventos pré-tenant), `actor_user_id`, `action`, `entity`, `entity_id`, `metadata_json` (sanitizado), `ip_hash` (opcional), `created_at`.
- IDX: (`tenant_id`,`created_at`), (`entity`,`entity_id`). Sem UPDATE/DELETE em operação normal.

## Regras de migração F03
1. Migration 001: tenants/users/memberships/auth tables.
2. Migration 002: nuclei + audit_logs.
3. Cada migration com up/down testado localmente; backup antes de aplicar em ambiente com dados.
4. Nenhuma migration destrutiva sem aprovação; expand/contract para mudanças futuras.
