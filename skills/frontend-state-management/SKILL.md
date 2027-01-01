---
name: frontend-state-management
version: 1.0.0
description: Gestão de estado frontend (server/cache/local/form) com previsibilidade.
---
# Skill: `frontend-state-management`

## Quando usar
- Estado complexo em UI, sincronização cliente/servidor.

## Regras / Passos
1. Preferir server state (fetch/cache) para dados remotos.
2. Estado local mínimo; elevar só quando necessário.
3. Form state isolado (RHF).
4. Evitar duplicar fonte de verdade.
5. Tratar loading/error/empty/stale.

## Checklist
- [ ] Sem estado global desnecessário.
- [ ] Invalidação clara.
- [ ] Sem race condition óbvia.

## Saída esperada
- Estado previsível e fácil de debugar.

## Limites
- Escolha de lib depende da stack.