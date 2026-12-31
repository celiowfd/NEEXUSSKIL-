---
name: db-schema-migration-safe
version: 1.0.0
description: Migrations SQL seguras (expand/contract), rollback e validação de schema/dados.
---
# Skill: `db-schema-migration-safe`

## Quando usar
- Mudanças de schema/dados em qualquer banco relacional.

## Inputs
- Estado atual, mudança desejada, janela de deploy, volume de dados.

## Regras / Passos
1. Migration versionada com `up` e `down` (quando seguro).
2. Usar expand/contract para mudanças breaking.
3. Backup/restore testado antes de produção.
4. Validar índices/constraints/FKs e compatibilidade da app.
5. Executar em staging antes de produção.

## Checklist
- [ ] Up/down revisados.
- [ ] Sem DROP destrutivo sem aprovação.
- [ ] Plano de rollback.

## Saída esperada
- Mudança de schema segura e rastreável.

## Limites
- Especialização de DB; N/A para Neexus (sem DB).
