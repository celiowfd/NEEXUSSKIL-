---
name: playwright-e2e-wcag
version: 1.0.0
description: Testes E2E automatizados com Playwright e verificação de acessibilidade WCAG 2.2 AA e responsividade.
---
# Skill: `playwright-e2e-wcag`

## Quando usar
- Validar fluxos críticos web e regressões de UI/acessibilidade.

## Inputs
- Fluxos críticos, ambiente de teste, critérios WCAG.

## Checklist de Execução
1. **Fluxos críticos:** login, navegação, ações principais e estados de erro.
2. **Acessibilidade:** teclado, foco visível, contraste e ausência de overflow mobile-first.
3. **Evidência:** registrar relatório; `NOT_RUN` ou `FAIL` bloqueia gate.

## Saída esperada
- Relatório E2E/WCAG com evidências.

## Limites
- Não marcar PASS sem execução real.
