---
name: ci-cd-github-actions
version: 1.0.0
description: Pipeline CI/CD com Duplo Verde obrigatório (test, typecheck, lint, build) antes de qualquer deploy Hostinger.
---
# Skill: `ci-cd-github-actions`

## Regras
1. Executar `npm run test`, `npm run typecheck`, `npm run lint` e `npm run build` em todo PR para `main`.
2. Bloquear merge se qualquer etapa do Duplo Verde falhar.
3. Deploy automático de produção proibido sem aprovação humana (`GO/NO-GO`).
