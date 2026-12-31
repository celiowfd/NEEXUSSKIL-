---
name: api-rate-limiting
version: 1.0.0
description: Rate limiting e proteção contra abuso em APIs (throttling, quotas, 429, observabilidade).
---
# Skill: `api-rate-limiting`

## Quando usar
- Endpoints públicos, auth, webhooks, uploads ou APIs sujeitas a abuso.

## Inputs
- Rotas críticas, identidade do cliente (IP/user/tenant/key), limites desejados.

## Regras / Passos
1. Definir chave de limite (IP, user, tenant, token) e janela.
2. Aplicar limites por rota sensível (auth/login/reset/webhook).
3. Responder `429` com `Retry-After` e erro padronizado.
4. Registrar métricas/logs (sem PII desnecessária).
5. Ajustar para H1 (sem estado local confiável entre instâncias) usando store compartilhado quando necessário.

## Checklist
- [ ] Rotas sensíveis protegidas.
- [ ] 429 consistente.
- [ ] Sem bloquear tráfego legítimo sem métrica.
- [ ] Bypass interno controlado.

## Saída esperada
- Política de rate limit aplicada e observável.

## Limites
- Não confiar só em IP em cenários NAT/mobile.