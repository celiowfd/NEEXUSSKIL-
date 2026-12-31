---
name: accessibility-a11y-check
version: 1.0.0
description: Checklist de acessibilidade (WCAG básico): teclado, foco, contraste, semântica e ARIA.
---
# Skill: `accessibility-a11y-check`

## Quando usar
- Revisar UI/componentes/formulários/modais.

## Inputs
- Telas/componentes, fluxo de teclado, tema/cores.

## Regras / Passos
1. Semântica HTML correta; ARIA só quando necessário.
2. Teclado completo (Tab/Shift/Enter/Esc), foco visível e preso em modal.
3. Contraste e tamanho de alvo adequados.
4. Labels/erros associados a campos; mensagens em aria-live quando dinâmicas.
5. Testar com leitor de tela básico e zoom/mobile.

## Checklist
- [ ] Sem trap de foco.
- [ ] Imagens com alt adequado.
- [ ] Formulários acessíveis.
- [ ] Estados visíveis.

## Saída esperada
- Lista de achados e correções de acessibilidade.

## Limites
- Não garante conformidade legal total; usar como gate mínimo.