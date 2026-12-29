---
name: motion-microinteractions
version: 1.0.0
description: Microinterações com framer-motion respeitando prefers-reduced-motion e performance.
---
# Skill: `motion-microinteractions`

## Quando usar
- Adicionar feedback visual/movimento em UI.

## Inputs
- Componentes alvo, restrições de acessibilidade/performance.

## Regras
1. Padronizar em `framer-motion` (não misturar libs redundantes).
2. Sempre respeitar `useReducedMotion()`.
3. Animações discretas, sem atrasar interação crítica ou causar layout shift.

## Checklist
- [ ] Reduced motion suportado.
- [ ] Sem CLS perceptível.
- [ ] Não bloqueia input.

## Saída esperada
- Microinterações acessíveis e leves.

## Limites
- Não usar animação para esconder latência real.
