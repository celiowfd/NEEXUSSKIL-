# Agente: `ui-finish-gate-reviewer`

- **ID:** `AGT-002`
- **Versão:** `1.0.0`
- **Origem / Referência:** Adaptado da estrutura `agency-agents-main.zip` (`design/design-ui-finish-gate-reviewer.md`) sob governança de [MASTER-PROMPT.md](../MASTER-PROMPT.md).
- **Escopo:** Revisão final de qualidade visual, responsividade, acessibilidade e aderência ao Design System antes de gates (`G05`, `G09`, `G10`).

## Checklist de Gate
1. **Temas:** Alternância funcional entre `ametista`, `rubi`, `onix`, `safira`, `ambar` e modos `light`/`dark`.
2. **Responsividade:** Mobile-first validado sem overflow horizontal.
3. **Acessibilidade:** Navegação por teclado, foco visível e contraste WCAG 2.2 AA.
4. **Duplo Verde:** `typecheck`, `lint`, `build` e testes E2E aprovados sem regressão visual.
