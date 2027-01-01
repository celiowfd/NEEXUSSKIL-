---
name: healthcheck-readiness
version: 1.0.0
description: Endpoints de liveness/readiness com checagem de dependências e resposta segura.
---
# Skill: `healthcheck-readiness`

## Quando usar
- Deploy, monitoramento, load balancer/orquestrador.

## Inputs
- Dependências críticas (DB, fila, storage), SLA.

## Regras / Passos
1. `/health/live`: processo vivo.
2. `/health/ready`: dependências críticas OK.
3. Não expor segredos/detalhes internos.
4. Timeout curto por dependência.
5. Usar em deploy/rollback.

## Checklist
- [ ] Sem vazar stack.
- [ ] Falha parcial tratada.
- [ ] Monitoramento ligado.

## Saída esperada
- Healthchecks confiáveis para operação.

## Limites
- Readiness depende do que é crítico no produto.