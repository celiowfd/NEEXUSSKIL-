---
name: db-migration-backup
version: 1.0.0
description: Migrações compatíveis (expand/contract), backup consistente e teste de restore antes de produção.
---
# Skill: `db-migration-backup`

## Regras
1. Toda migração de banco deve ser versionada e compatível (estratégia expand/contract para mudanças sem downtime).
2. Nunca restaurar backup antigo sobre dados novos em produção sem plano aprovado.
3. Testar restauração de backup em ambiente isolado antes de aprovar `G10`/`H04`.
