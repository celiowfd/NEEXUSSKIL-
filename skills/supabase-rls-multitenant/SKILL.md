---
name: supabase-rls-multitenant
version: 1.0.0
description: Padrões de Supabase/Postgres multi-tenant com RLS, policies e isolamento por tenant.
---
# Skill: `supabase-rls-multitenant`

## Quando usar
- Projetos com Supabase/Postgres multi-tenant. N/A para Neexus (sem DB).

## Inputs
- Modelo de tenant, papéis, tabelas e fluxos de acesso.

## Regras / Passos
1. `tenant_id` em tabelas tenant-scoped; FK/índice.
2. RLS ON em todas as tabelas expostas; policies por operação/papel.
3. Derivar identidade/tenant de claims JWT/sessão no servidor; nunca confiar no cliente.
4. `service_role` só backend controlado.
5. Testar acesso cruzado (tenant A não lê/escreve tenant B).

## Checklist
- [ ] RLS habilitado.
- [ ] Policies revisadas.
- [ ] Sem bypass no cliente.
- [ ] Testes negativos.

## Saída esperada
- Isolamento multi-tenant verificável.

## Limites
- Especialização DB. Requer ambiente Supabase real para PASS completo.