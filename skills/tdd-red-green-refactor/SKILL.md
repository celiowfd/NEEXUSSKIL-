---
name: tdd-red-green-refactor
version: 1.0.0
description: Ciclo TDD Red-Green-Refactor com falha relevante antes da implementação e cobertura de caminhos críticos.
---
# Skill: `tdd-red-green-refactor`

## Quando usar
- Implementar bugfix/feature com comportamento verificável.

## Inputs
- Requisito/bug, critério de aceite, suíte de testes.

## Regras
1. Escrever teste que falha antes da implementação (Red).
2. Implementar o mínimo para passar (Green).
3. Refatorar mantendo testes/contratos verdes (Refactor).
4. Nunca relaxar teste para forçar aprovação.

## Checklist
- [ ] Falha inicial observada.
- [ ] Passe verificado.
- [ ] Regressão coberta.

## Saída esperada
- Código com evidência de teste.

## Limites
- Não declarar TDD sem evidência do ciclo.
