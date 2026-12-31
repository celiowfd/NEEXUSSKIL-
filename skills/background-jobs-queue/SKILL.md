---
name: background-jobs-queue
version: 1.0.0
description: Jobs em background/filas com retry, idempotência e observabilidade.
---
# Skill: `background-jobs-queue`

## Quando usar
- Tarefas assíncronas (e-mail, importação, webhook, relatórios).

## Inputs
- Tipo de job, payload, SLA, limites de retry.

## Regras / Passos
1. Job idempotente; chave de deduplicação.
2. Retry com backoff e limite; dead-letter.
3. Timeout/cancelamento e métricas.
4. Não executar job longo no request (H1).
5. Logs por jobId/requestId.

## Checklist
- [ ] Reprocessamento seguro.
- [ ] Falha visível.
- [ ] Sem perda silenciosa.

## Saída esperada
- Processamento assíncrono confiável.

## Limites
- Requer worker/queue conforme ambiente.