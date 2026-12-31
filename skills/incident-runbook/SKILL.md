---
name: incident-runbook
version: 1.0.0
description: Runbook de incidente: triagem, mitigação, comunicação, postmortem e evidência.
---
# Skill: `incident-runbook`

## Quando usar
- Incidente em produção, degradação ou falha de segurança.

## Inputs
- Sintoma, logs, métricas, mudanças recentes, impacto.

## Regras / Passos
1. Contenção primeiro (reduzir impacto).
2. Coletar evidência (requestId, logs, métricas, timeline).
3. Mitigar/rollback com aprovação quando sensível.
4. Comunicar status e ETA realista.
5. Postmortem: causa raiz, ação corretiva, prevenção.

## Checklist
- [ ] Impacto identificado.
- [ ] Mitigação registrada.
- [ ] Sem apagar evidência.
- [ ] Ação preventiva criada.

## Saída esperada
- Incidente controlado com timeline e follow-ups.

## Limites
- Não inventar causa sem evidência.