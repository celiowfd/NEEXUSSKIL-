---
name: ux-states-and-a11y
version: 1.0.0
description: Estados completos de UI (loading, empty, error, success, offline, forbidden) e conformidade WCAG 2.2 AA.
---
# Skill: `ux-states-and-a11y`

## Quando usar
- Construir/revisar telas e componentes interativos.

## Inputs
- Fluxo do usuário, estados possíveis, critérios WCAG.

## Regras
1. Tratar explicitamente: `loading`, `empty`, `error`, `success`, `offline` e `forbidden`.
2. Nunca exibir controles falsos ou ações não implementadas.
3. Garantir teclado, foco visível, contraste WCAG 2.2 AA e touch targets adequados.

## Checklist
- [ ] Estados cobertos.
- [ ] A11y verificada.
- [ ] Sem dead-end.

## Saída esperada
- UI resiliente e acessível.

## Limites
- Não sacrificar clareza por estética.
