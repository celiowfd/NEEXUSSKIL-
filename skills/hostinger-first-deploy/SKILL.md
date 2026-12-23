---
name: hostinger-first-deploy
version: 1.0.0
description: Fluxo normativo Hostinger First (H1 Web App Node.js -> H2 VPS -> H3 via ADR) com gates H00-H05.
---
# Skill: `hostinger-first-deploy`

## Regras
1. Avaliar `H1` (Hostinger Web App Node.js) antes de propor `H2` (VPS) ou `H3` (cloud externa).
2. Validar `npm.cmd run typecheck`, `lint`, `build` e `test` (Duplo Verde) antes de gerar ficha hPanel.
3. Nunca publicar segredos, `.env`, keystores ou arquivos `.zip` de acervo no pacote de deploy.
4. Exigir aprovação humana (`GO/NO-GO`) antes de qualquer deploy em produção.
