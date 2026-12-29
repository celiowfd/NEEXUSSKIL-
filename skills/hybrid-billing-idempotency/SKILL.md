---
name: hybrid-billing-idempotency
version: 1.0.0
description: Cobrança híbrida com idempotency_key, webhooks autenticados e conciliação segura.
---
# Skill: `hybrid-billing-idempotency`

## Quando usar
- Fluxos financeiros, webhooks de pagamento, reconciliação.

## Inputs
- Eventos de cobrança, regras de estado, chaves de idempotência.

## Regras
1. Toda mutação financeira/webhook exige `idempotency_key` única por escopo/tenant.
2. Verificar assinatura/autenticidade do webhook antes de processar.
3. Registrar histórico financeiro imutável; nunca expor chaves de gateway no frontend.

## Checklist
- [ ] Reprocessamento seguro (idempotente).
- [ ] Assinatura validada.
- [ ] Auditoria sem PII sensível.

## Saída esperada
- Fluxo de cobrança resiliente a retries/duplicidade.

## Limites
- Especialização opcional; N/A para Neexus.
