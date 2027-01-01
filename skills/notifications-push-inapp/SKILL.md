---
name: notifications-push-inapp
version: 1.0.0
description: Notificações in-app/push com preferências, entrega e respeito a privacidade.
---
# Skill: `notifications-push-inapp`

## Quando usar
- Alertas, lembretes, atualizações de status.

## Inputs
- Eventos, canais, preferências do usuário, provider.

## Regras / Passos
1. Opt-in/opt-out e preferências por tipo.
2. Idempotência e dedupe por evento.
3. Conteúdo mínimo (sem dado sensível na notificação).
4. Retry/backoff para push; fallback in-app.
5. Métricas de entrega/clique.

## Checklist
- [ ] Permissão respeitada.
- [ ] Sem spam.
- [ ] Deep link seguro.

## Saída esperada
- Sistema de notificações confiável e controlado.

## Limites
- Push depende de plataforma/provider.