---
name: db-migration-backup
version: 1.0.0
description: Migrações compatíveis (expand/contract), backup consistente e teste de restore antes de produção.
---
# Skill: `db-migration-backup`

## Quando usar
- Mudanças de schema/dados em ambientes com persistência.

## Inputs
- Schema atual, migration proposta, política de backup/restore.

## Regras
1. Toda migração deve ser versionada e compatível (expand/contract quando necessário).
2. Nunca restaurar backup antigo sobre dados novos em produção sem plano aprovado.
3. Testar restauração em ambiente isolado antes de gate de produção.

## Checklist
- [ ] Up/down definidos.
- [ ] Backup verificado.
- [ ] Restore testado.

## Saída esperada
- Migration segura, reversível e auditável.

## Limites
- Especialização opcional; N/A para Neexus (sem DB).
