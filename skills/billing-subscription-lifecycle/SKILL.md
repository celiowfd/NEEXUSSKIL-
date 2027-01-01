---
name: billing-subscription-lifecycle
version: 1.0.0
description: Ciclo de assinatura/cobrança (trial, renovação, falha, cancelamento) com reconciliação.
---
# Skill: `billing-subscription-lifecycle`

## Quando usar
- SaaS com planos, trial, assinatura ou cobrança recorrente.

## Inputs
- Planos, provider, regras de trial/cancelamento, impostos.

## Regras / Passos
1. Estados claros (trial/active/past_due/canceled).
2. Fonte de verdade via webhooks reconciliados.
3. Idempotência em eventos de cobrança.
4. Comunicação clara ao usuário (falha, renovação, cancelamento).
5. Auditoria e acesso por tenant.

## Checklist
- [ ] Sem ativação sem confirmação.
- [ ] Dunning/falha tratada.
- [ ] Cancelamento efetivo.

## Saída esperada
- Lifecycle de billing previsível.

## Limites
- Impostos/jurisdição exigem validação especializada.