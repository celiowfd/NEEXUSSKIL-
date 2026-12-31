---
name: webhook-idempotency
version: 1.0.0
description: Webhooks seguros com verificação de assinatura, replay protection e idempotência.
---
# Skill: `webhook-idempotency`

## Quando usar
- Receber webhooks (pagamento, mensageria, integrações).

## Inputs
- Provedor, segredo/assinatura, esquema de evento, SLA.

## Regras / Passos
1. Verificar assinatura/HMAC antes de processar.
2. Idempotency key por event ID; armazenar processamento.
3. Replay protection (timestamp/tolerância).
4. Responder rápido; trabalho pesado em fila/job.
5. Logs sanitizados e retries seguros.

## Checklist
- [ ] Assinatura validada.
- [ ] Duplicata não reprocesa.
- [ ] Payload validado (Zod).
- [ ] Falhas observáveis.

## Saída esperada
- Endpoint de webhook seguro e idempotente.

## Limites
- Segredo no server/secret store; nunca no cliente.