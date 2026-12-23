---
name: multi-tenant-mysql
version: 1.0.0
description: Padrão obrigatório de isolamento multi-tenant para MySQL/MariaDB sem RLS nativo (Akita Way).
---
# Skill: `multi-tenant-mysql`

## Regras
1. Toda tabela de domínio possui `tenant_id` indexado.
2. `tenant_id` é sempre extraído da sessão autenticada no servidor, nunca confiado do payload do cliente.
3. Todo repositório exige `assertTenantScope(session, resourceTenantId)` e queries parametrizadas.
4. Todo endpoint multi-tenant deve ter teste negativo cross-tenant (`403 Forbidden`).
