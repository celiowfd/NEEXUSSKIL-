---
name: api-contract-openapi
version: 1.0.0
description: Contratos REST/OpenAPI com versionamento /api/v1, erros padronizados, paginação e idempotência.
---
# Skill: `api-contract-openapi`

## Quando usar
- Criar/revisar endpoints REST e contratos cliente-servidor.

## Inputs
- Requisitos, modelo de domínio, casos de erro, políticas de auth.

## Regras
1. Toda rota REST usa prefixo versionado (`/api/v1/...`) e schema validado no servidor.
2. Erros seguem `{ error: { code, message, requestId } }` sem vazamento de stack trace ou PII.
3. Paginação limitada (`limit <= 100`) e `idempotency_key` em mutações críticas.

## Checklist
- [ ] Request/response validados.
- [ ] AuthZ explícita.
- [ ] Erros/códigos HTTP consistentes.
- [ ] Exemplos e testes de contrato.

## Saída esperada
- Contrato OpenAPI/REST claro e testável.

## Limites
- Não expor dados sensíveis em exemplos.
