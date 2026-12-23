---
name: shadcn-tailwind-ui
version: 1.0.0
description: Padrão de componentes acessíveis com shadcn/ui, Tailwind CSS 4 e tokens semânticos compartilhados entre os 5 temas.
---
# Skill: `shadcn-tailwind-ui`

## Regras
1. Usar `cn()` (`clsx` + `tailwind-merge`) e variantes `cva` sem duplicar componentes por tema.
2. Referenciar exclusivamente tokens semânticos (`bg-background`, `text-foreground`, `bg-primary`, `border-border`).
3. Mobile-first com espaçamento consistente em escala 4/8px.
