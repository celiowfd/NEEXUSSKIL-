---
name: nextjs-h1-hardening
version: 1.0.0
description: Hardening para Next.js em H1 (headers, env, rate limit, cache, limites de runtime).
---
# Skill: `nextjs-h1-hardening`

## Quando usar
- Preparar app Next.js para produção (especialmente Hostinger H1).

## Inputs
- Rotas, variáveis de ambiente, requisitos de segurança/performance.

## Regras / Passos
1. Validar env no boot (sem default inseguro).
2. Headers: CSP, HSTS (quando TLS), X-Content-Type-Options, frame/referrer policy.
3. Rate limit em auth/webhooks/endpoints sensíveis.
4. Cache explícito: público vs privado; no-store para dados sensíveis.
5. Respeitar limites H1 (timeout/sem worker persistente); jobs longos fora do request.

## Checklist
- [ ] Sem segredo em `NEXT_PUBLIC_*`.
- [ ] CORS/CSRF conforme fluxo.
- [ ] 401/403/429 padronizados.

## Saída esperada
- App Next.js com baseline de segurança/performance para H1.

## Limites
- Especialização Next.js/H1; confirmar suporte real do plano.