---
name: api-contract-openapi
version: 1.0.0
description: Contratos REST/OpenAPI com versionamento /api/v1, erros padronizados, paginação e idempotência.
---
# Skill: `api-contract-openapi`

## Regras
1. Toda rota REST usa prefixo versionado (`/api/v1/...`) e schema validado no servidor.
2. Erros seguem `{ error: { code, message, requestId } }` sem vazamento de stack trace ou PII.
3. Paginação limitada (`limit <= 100`) e `idempotency_key` em mutações críticas.
