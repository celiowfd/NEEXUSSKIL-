---
name: hybrid-billing-idempotency
version: 1.0.0
description: Cobrança híbrida (mensalidades e taxas) com idempotency_key, webhooks autenticados e conciliação segura.
---
# Skill: `hybrid-billing-idempotency`

## Regras
1. Toda mutação de pagamento/webhook exige `idempotency_key` único por `tenant_id`.
2. Verificar assinatura do webhook antes de processar qualquer evento.
3. Registrar histórico financeiro imutável e nunca expor chaves de gateway no frontend.
