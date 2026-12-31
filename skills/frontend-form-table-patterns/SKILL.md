---
name: frontend-form-table-patterns
version: 1.0.0
description: Padrões de formulário e tabela (RHF, Zod, TanStack Table) com acessibilidade e estados.
---
# Skill: `frontend-form-table-patterns`

## Quando usar
- Telas de cadastro, filtros, listagem e edição.

## Inputs
- Schema de dados, contrato API, UX states.

## Regras / Passos
1. Form: React Hook Form + Zod (validação client/server).
2. Tabela: TanStack Table com paginação/sort/filtro controlados.
3. Estado: loading/empty/error/success; optimistic update só com rollback.
4. A11y: labels, erros por campo, foco, teclado.
5. Sem `any`; tipos derivados do schema.

## Checklist
- [ ] Validação consistente.
- [ ] Sem perda de estado em erro.
- [ ] Mobile/responsivo.

## Saída esperada
- UI de dados previsível, acessível e tipada.

## Limites
- Não duplicar regra de negócio no cliente.