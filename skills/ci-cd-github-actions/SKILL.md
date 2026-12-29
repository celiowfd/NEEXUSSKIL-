---
name: ci-cd-github-actions
version: 1.0.0
description: Pipeline CI/CD com Duplo Verde obrigatório (test, typecheck, lint, build) antes de qualquer deploy.
---
# Skill: `ci-cd-github-actions`

## Quando usar
- Configurar CI/CD para repositórios com validação automatizada.

## Inputs
- Scripts do projeto, ambiente alvo, políticas de branch/release.

## Regras
1. Executar `test`, `typecheck`, `lint` e `build` em PR para branch principal.
2. Bloquear merge se qualquer etapa do Duplo Verde falhar.
3. Deploy automático de produção proibido sem aprovação humana (`GO/NO-GO`).

## Checklist
- [ ] Jobs com exit code real.
- [ ] Segredos em secret store (não no repo).
- [ ] Artefatos/logs sanitizados.

## Saída esperada
- Pipeline reproduzível com gates claros.

## Limites
- Não promover para produção sem aprovação.
