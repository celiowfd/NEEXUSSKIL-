---
name: admin-rbac-audit-log
version: 1.0.0
description: RBAC administrativo com trilha de auditoria para ações sensíveis.
---
# Skill: `admin-rbac-audit-log`

## Quando usar
- Painel admin, ações destrutivas, gestão de usuários/roles/tenant.

## Inputs
- Papéis, permissões, ações sensíveis, requisitos de auditoria.

## Regras / Passos
1. RBAC no servidor (deny by default).
2. Tenant scope em toda query/mutação.
3. Audit log append-only: quem, o quê, quando, alvo, antes/depois (sem segredo).
4. Confirmação para ações destrutivas.
5. Testes negativos (usuário comum não executa ação admin).

## Checklist
- [ ] Sem bypass no cliente.
- [ ] Ação sensível registrada.
- [ ] Sem PII/segredo no log.

## Saída esperada
- Admin seguro com rastreabilidade.

## Limites
- Requer storage de auditoria adequado.