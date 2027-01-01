---
name: audit-trail-compliance
version: 1.0.0
description: Trilha de auditoria para conformidade, investigação e rastreabilidade.
---
# Skill: `audit-trail-compliance`

## Quando usar
- Ações administrativas, financeiras, acesso a dados sensíveis.

## Inputs
- Eventos auditáveis, retenção, requisitos legais.

## Regras / Passos
1. Registrar ator, ação, alvo, timestamp, origem, resultado.
2. Append-only; proteger contra alteração.
3. Sem segredos/PII desnecessária.
4. Retenção e acesso restrito.
5. Consultável para investigação.

## Checklist
- [ ] Evento crítico coberto.
- [ ] Integridade preservada.
- [ ] Acesso auditado.

## Saída esperada
- Trilha auditável e defensável.

## Limites
- Não substitui assessoria jurídica.