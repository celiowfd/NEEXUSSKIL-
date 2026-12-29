---
name: code-review-akita
version: 1.0.0
description: Revisão de código orientada a segurança (5 Portas Akita Way), Clean Code, SOLID e prevenção de regressões.
---
# Skill: `code-review-akita`

## Quando usar
- Revisar PRs, diffs e mudanças de regra de negócio.

## Inputs
- Diff, requisitos, testes, contexto de risco.

## Checklist de Revisão
1. **Isolamento & Auth:** toda operação sensível valida sessão/autorização no servidor.
2. **Qualidade:** nomes claros, funções pequenas, erros tratados sem engolir exceções.
3. **Segredos:** zero tokens, senhas ou PII em código/logs/arquivos versionados.
4. **Testes:** mudança de regra exige teste cobrindo caso e regressão.

## Saída esperada
- Achados priorizados (severidade, evidência, correção).

## Limites
- Não aprovar achado crítico/alto sem correção/reteste.
