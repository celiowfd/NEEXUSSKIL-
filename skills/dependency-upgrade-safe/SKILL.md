---
name: dependency-upgrade-safe
version: 1.0.0
description: Upgrade seguro de dependências com SCA, changelog, lockfile e smoke tests.
---
# Skill: `dependency-upgrade-safe`

## Quando usar
- Atualizar libs/frameworks ou corrigir vulnerabilidades.

## Inputs
- Dependências alvo, lockfile, comandos de test/build.

## Regras / Passos
1. Ler changelog/breaking changes.
2. Atualizar em lote pequeno; manter lockfile.
3. Rodar SCA + typecheck/lint/test/build.
4. Smoke test do fluxo crítico.
5. Rollback simples (reverter commit/lockfile).

## Checklist
- [ ] Sem vulnerabilidade nova conhecida.
- [ ] Build verde.
- [ ] Mudança justificada.

## Saída esperada
- Dependências atualizadas com evidência.

## Limites
- Não atualizar tudo cegamente em release crítico.