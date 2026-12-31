---
name: tech-debt-triage
version: 1.0.0
description: Triagem de dívida técnica com impacto, risco e plano incremental.
---
# Skill: `tech-debt-triage`

## Quando usar
- Código legado, TODOs acumulados, risco recorrente.

## Inputs
- Lista de débitos, incidentes, métricas, área afetada.

## Regras / Passos
1. Registrar débito (sintoma, causa, impacto, risco).
2. Priorizar por impacto/risco/esforço.
3. Fatiar em PRs pequenos com testes.
4. Não misturar refactor grande com feature crítica sem necessidade.
5. Fechar com evidência (antes/depois).

## Checklist
- [ ] Item rastreável.
- [ ] Dono definido.
- [ ] Critério de pronto.

## Saída esperada
- Backlog de dívida priorizado e acionável.

## Limites
- Não reescrever tudo sem evidência de ganho.