---
name: tenant-onboarding-provisioning
version: 1.0.0
description: Onboarding/provisionamento de tenant com isolamento, defaults e auditoria.
---
# Skill: `tenant-onboarding-provisioning`

## Quando usar
- Criar novo cliente/organização em SaaS multi-tenant.

## Inputs
- Dados do tenant, plano, admin inicial, limites.

## Regras / Passos
1. Provisionar tenant com ID imutável.
2. Criar admin inicial com menor privilégio necessário.
3. Aplicar defaults/limites por plano.
4. Registrar auditoria do provisionamento.
5. Rollback/cleanup em falha parcial.

## Checklist
- [ ] Isolamento ativo.
- [ ] Sem segredo exposto.
- [ ] Idempotência no provisionamento.

## Saída esperada
- Tenant pronto com segurança e rastreio.

## Limites
- Depende do modelo de dados/auth.