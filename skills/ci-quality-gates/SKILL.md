---
name: ci-quality-gates
version: 1.0.0
description: Gates de qualidade local/CI (typecheck, lint, test, build, SCA, secret-scan, coverage) com evidência reproduzível.
---
# Skill: `ci-quality-gates`

## Quando usar
- Configurar ou revisar pipeline de qualidade em projeto novo/existente.

## Inputs
- Stack/comandos do projeto, ambiente (H1/H2/CI), critérios mínimos.

## Regras / Passos
1. Definir gates mínimos: `typecheck`, `lint`, `test`, `build` (comandos exatos).
2. Segurança: SCA (`npm audit`/equivalente), secret-scan dedicado, SAST quando aplicável.
3. Cobertura: meta por módulo crítico; reportar quando bloqueado.
4. Execução: local antes de PR; CI reproduz o mesmo conjunto.
5. Evidência: registrar comando, resultado (PASS/FAIL/BLOCKED) e saída relevante.

## Checklist
- [ ] Comandos documentados.
- [ ] Falha bloqueia merge/release.
- [ ] Sem segredo em logs.
- [ ] Evidência em PR/release notes.

## Saída esperada
- Pipeline/gates claros com resultado verificável.

## Limites
- Não declarar PASS sem execução/evidência.