---
name: shadcn-tailwind-ui
version: 1.0.0
description: Padrão de componentes acessíveis com shadcn/ui, Tailwind CSS e tokens semânticos.
---
# Skill: `shadcn-tailwind-ui`

## Quando usar
- Construir UI com componentes acessíveis e design tokens.

## Inputs
- Design system/tokens, componentes necessários, requisitos de acessibilidade.

## Regras
1. Usar `cn()` (`clsx` + `tailwind-merge`) e variantes `cva` sem duplicar componentes por tema.
2. Referenciar tokens semânticos (`bg-background`, `text-foreground`, `primary`, `border`) em vez de cores hardcoded.
3. Mobile-first com espaçamento consistente.

## Checklist
- [ ] Estados e acessibilidade cobertos.
- [ ] Sem hardcode de cor/tema.
- [ ] Componentes reutilizáveis.

## Saída esperada
- UI consistente, acessível e reutilizável.

## Limites
- Não esconder complexidade de acessibilidade com wrappers.
