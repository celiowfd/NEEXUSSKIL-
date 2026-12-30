# Blueprint Base — Neexus (Frontend + Backend + Dashboard)

- **Status:** Recomendação padrão (ajustar por ADR/projeto)
- **Data:** 2026-12-30
- **Objetivo:** base open source pragmática para novos projetos (dashboard/admin + API)

## Stack recomendada (padrão)

| Camada | Padrão | Alternativa |
|---|---|---|
| Frontend | Next.js 16 (App Router) + React 19 + TypeScript | Vite SPA quando não precisar SSR |
| UI | Tailwind CSS v4 + shadcn/ui + Radix/Base UI + Lucide | UI kit premium só com licença clara |
| Dados UI | TanStack Query + TanStack Table + React Hook Form + Zod | SWR |
| Backend | Next.js Route Handlers (`/api/v1/*`) (monólito H1) | Fastify/NestJS quando separar API |
| DB | MySQL/MariaDB (Hostinger H1) | Postgres (VPS/externo) por ADR |
| ORM/Migrations | SQL migrations versionadas (início) | Drizzle/Prisma após decisão |
| Auth | Firebase Auth (ID token verificado no servidor) / Auth.js OIDC | Conforme requisito |
| Testes | Vitest + Testing Library + Playwright | Jest se legado |
| Qualidade | ESLint + `tsc --noEmit` + build + testes (Duplo Verde) | SAST/SCA/secret scan no CI |
| Deploy | Hostinger H1 (Node 22 LTS) → H2 VPS Docker | H3 só por ADR |

## Base de dashboard OSS (curadas)
- **Kiranism/next-shadcn-dashboard-starter** (MIT): mais completo (auth/billing/tables). Bom para SaaS.
- **arhamkhnz/next-shadcn-admin-dashboard** (MIT): UI/dashboard leve, fácil adaptar.
- **ShadcnStore/Chronicle** (MIT): data adapter único, bom para plugar backend real.
- **Refine core** (MIT): melhor para CRUD-heavy/headless.

## Blueprint mínimo (novo projeto)
1. **F00/F01:** PRD, domínio, stack, hosting, riscos.
2. **F02:** design tokens/tema, contratos API, schema, threat model.
3. **F03:** auth server-side + tenant/roles + testes negativos.
4. **F04:** módulos CRUD com `tenant_id`, validação Zod, paginação.
5. **F05:** dashboard (tabela/filtros/form/estados/a11y).
6. **F09/F10:** Duplo Verde, SAST/SCA/secret scan, staging, GO/NO-GO.

## Estrutura recomendada
```text
app/
  (dashboard)/
  api/v1/
components/
  ui/
  features/
lib/
  auth/
  db/
  security/
  validators/
tests/
docs/engineering/
```

## Regras inegociáveis
- Sem segredos no repo/bundle/logs.
- AuthZ/AuthN no servidor.
- `tenant_id` derivado da sessão (nunca do cliente).
- Migrations versionadas + rollback.
- Evidência para claims (test/build/lint).