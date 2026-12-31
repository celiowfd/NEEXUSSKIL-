---
name: backup-restore-drill
version: 1.0.0
description: Rotina de backup e teste de restore com RPO/RTO e evidência.
---
# Skill: `backup-restore-drill`

## Quando usar
- Antes de migration/release, ou ao definir operação de produção.

## Inputs
- Sistemas de dados, criticidade, RPO/RTO, storage.

## Regras / Passos
1. Definir escopo (DB, arquivos, secrets/config).
2. Automatizar backup e retenção.
3. Testar restore em ambiente seguro.
4. Medir RPO/RTO reais.
5. Registrar evidência e gaps.

## Checklist
- [ ] Backup executado.
- [ ] Restore testado.
- [ ] Acesso restrito.
- [ ] Procedimento documentado.

## Saída esperada
- Backup/restore comprovado com métricas.

## Limites
- Sem restore testado, backup é UNKNOWN.