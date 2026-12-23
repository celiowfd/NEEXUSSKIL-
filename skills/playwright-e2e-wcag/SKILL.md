---
name: playwright-e2e-wcag
version: 1.0.0
description: Testes E2E automatizados com Playwright e verificação de acessibilidade WCAG 2.2 AA e responsividade.
---
# Skill: `playwright-e2e-wcag`

## Checklist de Execução
1. **Fluxos Críticos:** Login, troca de tema (`ametista|rubi|onix|safira|ambar`), navegação e isolamento de tenant.
2. **Acessibilidade:** Navegação por teclado, foco visível, contraste e ausência de overflow horizontal mobile-first.
3. **Evidência:** Registrar relatório de execução; `NOT_RUN` ou `FAIL` bloqueia gate `G05`/`G09`.
