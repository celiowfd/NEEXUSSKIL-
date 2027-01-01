---
name: multi-tenant-saas
version: 1.0.0
description: Padrões de SaaS multi-tenant (isolamento, limites, onboarding e billing-ready).
---
# Skill: `multi-tenant-saas`

## Quando usar
- Produto SaaS com múltiplos clientes/organizações.

## Inputs
- Modelo de tenant, papéis, planos/limites, dados compartilhados.

## Regras / Passos
1. Definir tenant boundary (org/workspace) e chave de escopo.
2. Isolar dados por tenant em toda consulta/mutação.
3. RBAC por tenant; papéis mínimos.
4. Limites por plano (rate/storage/assentos) com medição.
5. Auditoria e suporte a exportação/exclusão.

## Checklist
- [ ] Sem cross-tenant.
- [ ] Tenant derivado no servidor.
- [ ] Limites observáveis.

## Saída esperada
- Base SaaS multi-tenant segura.

## Limites
- Requer decisões de produto/billing.