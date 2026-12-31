---
name: caching-cdn-strategy
version: 1.0.0
description: Estratégia de cache/invalidação/CDN para performance segura (sem vazar dado privado).
---
# Skill: `caching-cdn-strategy`

## Quando usar
- Definir cache de páginas, APIs, assets ou CDN.

## Inputs
- Tipo de dado (público/privado), TTL, gatilhos de invalidação, stack.

## Regras / Passos
1. Classificar resposta: pública, privada, sensível (`no-store`).
2. Definir TTL, stale-while-revalidate e chave de cache.
3. Invalidar por evento (publicação/update) quando necessário.
4. CDN para assets estáticos com hash/versionamento.
5. Nunca cachear resposta autenticada/tenant-specific como pública.

## Checklist
- [ ] Sem cache cross-tenant.
- [ ] Headers corretos (`Cache-Control`, `Vary`).
- [ ] Invalidação testada.

## Saída esperada
- Política de cache segura com evidência.

## Limites
- Confirmar suporte real do host/CDN.