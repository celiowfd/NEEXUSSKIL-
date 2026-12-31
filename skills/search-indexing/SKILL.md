---
name: search-indexing
version: 1.0.0
description: Busca e indexação (filtros, paginação, ranking) com segurança e performance.
---
# Skill: `search-indexing`

## Quando usar
- Listagens com busca textual/filtros avançados.

## Inputs
- Campos buscáveis, filtros, volume, SLA de atualização.

## Regras / Passos
1. Definir fonte de verdade e estratégia (SQL LIKE/FTS/índice externo).
2. Paginação estável; limites máximos.
3. Sanitizar query; prevenir injeção.
4. Indexar campos usados em filtro/ordem.
5. Respeitar tenant/permissão no resultado.

## Checklist
- [ ] Sem vazamento cross-tenant.
- [ ] Query limitada.
- [ ] Índices revisados.

## Saída esperada
- Busca previsível, segura e performática.

## Limites
- FTS/engine externo depende da stack.