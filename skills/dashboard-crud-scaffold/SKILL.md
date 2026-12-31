---
name: dashboard-crud-scaffold
version: 1.0.0
description: Scaffold de dashboard CRUD (Next.js + shadcn/ui + TanStack + Zod) com estados, validação e integração API segura.
---
# Skill: `dashboard-crud-scaffold`

## Quando usar
- Criar tela admin/dashboard com listagem, filtros, formulário e ações CRUD.

## Inputs
- Entidade/campos, contrato API, regras de permissão/tenant, design tokens.

## Regras / Passos
1. Definir contrato: `GET/POST/PATCH/DELETE /api/v1/<entidade>` com Zod e erros padronizados.
2. UI: tabela (TanStack Table), filtros na URL, formulário (React Hook Form + Zod), ações com confirmação.
3. Estados obrigatórios: loading, empty, error, success, forbidden/offline quando aplicável.
4. Segurança: auth/tenant no servidor; UI só reflete permissão, não concede.
5. Testes: unit/integração do schema/API + E2E do fluxo crítico.

## Checklist
- [ ] Sem `any`; tipos explícitos.
- [ ] Paginação/limite.
- [ ] 401/403 tratados.
- [ ] A11y (teclado/foco/labels).

## Saída esperada
- CRUD funcional com UI consistente e API validada.

## Limites
- Não expor segredo. Não confiar em tenant_id do cliente.