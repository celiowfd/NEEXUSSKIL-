---
name: import-export-csv
version: 1.0.0
description: Importação/exportação CSV segura com validação, mapeamento e relatórios de erro.
---
# Skill: `import-export-csv`

## Quando usar
- Migração de dados, carga em lote, exportação operacional.

## Inputs
- Schema, colunas, delimitador, encoding, limites.

## Regras / Passos
1. Validar cabeçalho, tipos e tamanho.
2. Pré-visualização + dry-run antes de importar.
3. Idempotência/chave de dedupe.
4. Relatório de erros por linha.
5. Exportar com colunas explícitas e sem dados sensíveis indevidos.

## Checklist
- [ ] Sem injeção de fórmula.
- [ ] Encoding tratado (UTF-8).
- [ ] Rollback/backup antes de carga grande.

## Saída esperada
- Import/export previsível e auditável.

## Limites
- Cargas grandes podem exigir job assíncrono.