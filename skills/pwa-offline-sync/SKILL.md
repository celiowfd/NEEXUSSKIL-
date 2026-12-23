---
name: pwa-offline-sync
version: 1.0.0
description: PWA offline-first com service worker, cache versionado, IndexedDB, operationId/idempotency e fila de sincronização.
---
# Skill: `pwa-offline-sync`

## Regras
1. Usar IDs estáveis, `operationId`/`idempotency_key` e versão do registro para resolução de conflitos.
2. Fila persistente em IndexedDB com retries limitados e backoff.
3. Nunca cachear dados privados indiscriminadamente; limpar cache sensível no logout ou troca de tenant.
