---
name: load-testing-capacity
version: 1.0.0
description: Teste de carga/capacidade com cenários realistas e limites conhecidos.
---
# Skill: `load-testing-capacity`

## Quando usar
- Antes de lançamento, campanha ou mudança de infra.

## Inputs
- Fluxos críticos, RPS alvo, ambiente, limites.

## Regras / Passos
1. Definir cenários e SLO.
2. Testar em ambiente representativo.
3. Medir latência, erro, saturação.
4. Identificar gargalo e limite seguro.
5. Não testar produção sem aprovação/controle.

## Checklist
- [ ] Sem DDoS acidental.
- [ ] Dados de teste seguros.
- [ ] Resultado documentado.

## Saída esperada
- Capacidade conhecida com evidência.

## Limites
- Ambiente diferente pode distorcer resultado.