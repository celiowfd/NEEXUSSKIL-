---
name: data-migration-etl
version: 1.0.0
description: Migração/ETL de dados com validação, reconciliação e rollback.
---
# Skill: `data-migration-etl`

## Quando usar
- Importar/migrar dados entre sistemas ou versões de schema.

## Inputs
- Origem/destino, mapeamento, volume, janela.

## Regras / Passos
1. Mapear campos e transformações.
2. Dry-run com amostra; validar contagens/checksums.
3. Idempotência e checkpoint.
4. Backup antes da carga real.
5. Reconciliação pós-carga e rollback.

## Checklist
- [ ] Sem perda/duplicação.
- [ ] PII tratada.
- [ ] Evidência de reconciliação.

## Saída esperada
- Migração rastreável e reversível.

## Limites
- Carga grande requer janela/monitoramento.