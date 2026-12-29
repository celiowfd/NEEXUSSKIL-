---
name: pwa-offline-sync
version: 1.0.0
description: PWA offline-first com service worker, cache versionado, IndexedDB, operationId/idempotency e fila de sincronização.
---
# Skill: `pwa-offline-sync`

## Quando usar
- Apps web com requisito offline/sincronização.

## Inputs
- Entidades sincronizáveis, regras de conflito, limites de cache.

## Regras
1. Usar IDs estáveis, `operationId`/`idempotency_key` e versão de registro para conflitos.
2. Fila persistente (IndexedDB) com retries limitados e backoff.
3. Nunca cachear dados privados indiscriminadamente; limpar cache sensível no logout/troca de tenant.

## Checklist
- [ ] Reenvio idempotente.
- [ ] Conflitos tratados.
- [ ] Cache sensível controlado.

## Saída esperada
- Sincronização previsível e segura.

## Limites
- Especialização opcional; N/A para Neexus.
