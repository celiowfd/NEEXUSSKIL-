---
name: feature-flag-rollout
version: 1.0.0
description: Feature flags, rollout gradual, canário e kill switch com rollback seguro.
---
# Skill: `feature-flag-rollout`

## Quando usar
- Lançar funcionalidade de risco, A/B ou rollout gradual.

## Inputs
- Feature, público alvo, métrica de sucesso/erro, plano de rollback.

## Regras / Passos
1. Flag nomeada, dono, escopo e data de remoção.
2. Default seguro (off) para mudanças sensíveis.
3. Rollout gradual (%, tenant, allowlist) com monitoramento.
4. Kill switch e rollback documentados.
5. Remover flag após estabilizar.

## Checklist
- [ ] Flag observável.
- [ ] Sem vazamento de segredo.
- [ ] Rollback testado.
- [ ] Cleanup planejado.

## Saída esperada
- Rollout controlado com reversão rápida.

## Limites
- Não usar flag para esconder bug crítico sem correção.