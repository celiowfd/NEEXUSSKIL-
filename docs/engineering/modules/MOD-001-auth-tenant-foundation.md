# MOD-001 — Fundação Auth + Tenant (F03 / G03)

- **Status:** PLANEJADO (sem implementação)
- **Data:** 2026-12-28
- **Base:** MASTER-PROMPT 5.3.0, ADR-003, 01-prd, 02-cloud, 10-security, R-001/R-003/R-008
- **Objetivo:** estabelecer autenticação, sessão, contexto de tenant e autorização server-side antes de módulos de negócio.

## 1) Escopo
Inclui:
- Auth OIDC (Auth.js/NextAuth ou equivalente compatível com Next.js 16) com sessão server-side segura.
- Identidade e `tenant_id` derivados de credencial verificada (nunca de input do cliente).
- RBAC mínimo (admin_tenant, operador, responsavel) aplicado no servidor.
- Guardas reutilizáveis para Route Handlers/Server Actions.
- Testes negativos (401/403/tenant isolation/IDOR).

Não inclui (F04+):
- CRUD completo de negócio, cobrança, portal completo, PWA/offline, Android.

## 2) Contratos e invariantes
- Toda query de dado tenant-scoped recebe `tenant_id` de contexto autenticado.
- Ausência de sessão => 401. Sessão sem permissão/tenant => 403.
- `POST /api/v1/nuclei` e `PATCH /api/v1/tenant/theme` devem exigir sessão + permissão + tenant.
- Nenhum segredo em `NEXT_PUBLIC_*`, logs, client bundle ou docs.
- IDs estáveis; erros no formato `{ error: { code, message } }`.

## 3) Modelo mínimo (MySQL)
Tabelas iniciais (ajustar por ADR/migration real):
- `tenants` (id, name, status, created_at)
- `users` (id, email, name, status, created_at)
- `tenant_memberships` (user_id, tenant_id, role, status)
- `sessions`/contas conforme adapter Auth.js escolhido
- `audit_log` (tenant_id, actor_user_id, action, entity, entity_id, metadata_sanitized, created_at)

Regras:
- PKs/UKs e FKs explícitas; índices por `tenant_id` + chave de busca.
- Sem RLS nativa (MySQL): isolamento por repositório/query parametrizada + testes negativos.

## 4) Arquitetura proposta (Next.js App Router)
- `lib/auth/*`: configuração Auth.js/OIDC, callbacks de sessão, resolução de membership.
- `lib/security/tenant-context.ts`: `requireSession()`, `requireTenantContext()`, `requireRole()`.
- `lib/db/*`: pool MySQL server-only, repositórios que exigem `tenant_id`.
- `app/api/v1/*`: handlers finos; sem lógica de autorização no cliente.
- Middleware apenas para UX/redirect; autorização real no servidor.

## 5) Entregas técnicas (ordem)
1. **ADR/Auth stack**: confirmar provider OIDC e adapter de sessão (MySQL) compatíveis com H1.
2. **Schema/migrations**: criar tabelas base + rollback testado local.
3. **Auth wiring**: login/logout/session callback; cookie seguro (HttpOnly/Secure/SameSite conforme fluxo).
4. **Tenant guard**: contexto obrigatório + RBAC.
5. **Refatorar rotas existentes**: nuclei/theme protegidas; remover `null` tenant.
6. **Audit log mínimo**: eventos authz críticos (sanitizados).
7. **Testes**: unit (guards), integração (DB real/local), negativos 401/403/IDOR.
8. **Docs**: atualizar 03-domain, 04-data, 05-api, 10-security, 14-traceability (quando criada), 15-state.

## 6) Critérios G03 (evidência obrigatória)
- [ ] Sessão autenticada funcional em ambiente local.
- [ ] `tenant_id` derivado apenas de contexto autenticado.
- [ ] Rotas protegidas retornam 401/403 corretamente.
- [ ] Teste negativo cross-tenant/IDOR passa.
- [ ] Migrations aplicam e rollback testado.
- [ ] Sem segredos em código/logs/bundle.
- [ ] Duplo Verde V1/V2 para escopo F03.

## 7) Riscos / decisões pendentes
- R-003 Hostinger/DB real UNKNOWN (bloqueia deploy, não bloqueia design local).
- Escolha OIDC provider (Firebase Auth vs outro) — ADR + impacto em custos/LGPD.
- Node 22 alvo H1 vs Node 26 local (padronizar CI/runtime).
- Cobertura/SAST/SCA/secret-scan devem entrar no CI.

## 8) Evidência esperada
- Logs de testes/exit codes, migration up/down, checklist de rotas protegidas, revisão de diff, atualização de docs e checkpoint.
