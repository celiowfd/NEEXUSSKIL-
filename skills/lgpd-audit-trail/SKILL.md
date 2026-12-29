---
name: lgpd-audit-trail
version: 1.0.0
description: Conformidade LGPD (minimização, consentimento, retenção/anonimização) e trilha de auditoria sanitizada.
---
# Skill: `lgpd-audit-trail`

## Quando usar
- Tratamento de dados pessoais, auditoria, consentimento, retenção.

## Inputs
- Tipos de dados, base legal, fluxos de acesso/exclusão.

## Regras
1. Minimizar dados pessoais; tratar menores com cuidado e consentimento aplicável.
2. `audit_logs` imutáveis para ações críticas (login, permissão, financeiro, exclusão).
3. Nunca registrar PII sensível, senhas ou tokens em logs/documentação.

## Checklist
- [ ] Finalidade/base legal registradas.
- [ ] Retenção/anonimização definidas.
- [ ] Logs sanitizados.

## Saída esperada
- Controles LGPD verificáveis e trilha auditável.

## Limites
- Requer validação jurídica quando aplicável.
