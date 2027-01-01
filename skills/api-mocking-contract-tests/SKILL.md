---
name: api-mocking-contract-tests
version: 1.0.0
description: Mocks e contract tests para APIs (schema, exemplos e regressão).
---
# Skill: `api-mocking-contract-tests`

## Quando usar
- Integrar frontend/backend ou validar contratos de API.

## Inputs
- OpenAPI/Zod schemas, casos de sucesso/erro.

## Regras / Passos
1. Gerar/usar mocks a partir do contrato.
2. Validar request/response contra schema.
3. Testar casos de erro (401/403/404/422/500).
4. Detectar breaking changes no CI.
5. Manter exemplos realistas.

## Checklist
- [ ] Mock não diverge do contrato.
- [ ] Casos negativos cobertos.
- [ ] CI falha em quebra.

## Saída esperada
- Contrato protegido por testes.

## Limites
- Mock não substitui teste de integração real.