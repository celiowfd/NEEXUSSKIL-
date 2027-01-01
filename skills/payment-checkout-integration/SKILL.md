---
name: payment-checkout-integration
version: 1.0.0
description: Integração de pagamentos/checkout com webhook, reconciliação e idempotência.
---
# Skill: `payment-checkout-integration`

## Quando usar
- Cobrança, checkout, assinatura, pagamento único.

## Inputs
- Provedor, produtos/planos, moedas, webhooks.

## Regras / Passos
1. Criar checkout no servidor; nunca confiar em valor vindo do cliente.
2. Confirmar pagamento por webhook assinado (fonte de verdade).
3. Idempotência por evento/pedido.
4. Reconciliar estados (pending/paid/failed/refunded).
5. Logs/auditoria sem dados de cartão.

## Checklist
- [ ] Webhook verificado.
- [ ] Sem PCI no app.
- [ ] Reconciliação idempotente.

## Saída esperada
- Fluxo de pagamento seguro e reconciliável.

## Limites
- PCI/tributação dependem do provedor/jurisdição.