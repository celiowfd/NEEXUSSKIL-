---
name: open-source-bootstrap
version: 1.0.0
description: Bootstrap de projeto a partir de base OSS (licença, fork/adaptação, limpeza, governança e primeiro gate).
---
# Skill: `open-source-bootstrap`

## Quando usar
- Iniciar novo projeto a partir de boilerplate open source.

## Inputs
- Repo base, licença, stack alvo, requisitos do produto.

## Regras / Passos
1. Confirmar licença e atribuição necessária.
2. Clonar/forkar com proveniência; remover branding/segredos/exemplos inúteis.
3. Definir stack alvo (H1/H2), envs e CI.
4. Rodar gate inicial: typecheck/lint/test/build.
5. Criar docs mínimas (PRD, state, risks) e ADRs.

## Checklist
- [ ] Licença compatível.
- [ ] Segredos removidos.
- [ ] Build verde.
- [ ] README atualizado.

## Saída esperada
- Base OSS pronta para evolução com governança.

## Limites
- Não manter código/licença incompatível sem decisão.