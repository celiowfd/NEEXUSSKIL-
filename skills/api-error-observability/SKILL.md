---
name: api-error-observability
version: 1.0.0
description: Padrão de erros, logs sanitizados, request-id, healthcheck e observabilidade mínima para APIs.
---
# Skill: `api-error-observability`

## Quando usar
- Criar/revisar APIs, handlers e middleware.

## Inputs
- Rotas, formato de erro, requisitos de logs/monitoramento.

## Regras / Passos
1. Erros JSON padronizados: `{ error: { code, message, requestId } }` (sem stack/PII).
2. Gerar/propagar `requestId` em toda request.
3. Logs estruturados e sanitizados (sem segredo/token/PII).
4. Healthcheck (`/health`) e métricas básicas (latência, erros, status).
5. Alertas para 5xx, latência e falhas de dependência.

## Checklist
- [ ] 4xx/5xx consistentes.
- [ ] Sem vazamento de detalhes internos.
- [ ] Logs correlacionáveis por requestId.

## Saída esperada
- API observável e segura para diagnóstico.

## Limites
- Não logar payload sensível.