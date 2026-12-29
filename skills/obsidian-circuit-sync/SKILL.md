---
name: obsidian-circuit-sync
version: 1.0.0
description: Sincronização segura unidirecional (projeto -> vault Obsidian) com preservação de inbox/ e zero segredos.
---
# Skill: `obsidian-circuit-sync`

## Quando usar
- Espelhar documentação do projeto no vault Obsidian autorizado.

## Inputs
- Caminho do vault, project_id, docs fonte, manifesto anterior.

## Regras
1. Escrita restrita ao diretório autorizado do projeto no vault.
2. Nunca sobrescrever `inbox/` ou alterar `.obsidian/`.
3. Nunca copiar `.git`, `.env`, `node_modules`, chaves, keystores ou dados pessoais.
4. Registrar checkpoint/estado de sync a cada execução.

## Checklist
- [ ] Permissão/caminho validados.
- [ ] Sem segredos.
- [ ] Status SYNCED/PENDING/FAILED/CONFLICT registrado.

## Saída esperada
- Espelho documental sanitizado e rastreável.

## Limites
- Não criar vault alternativo; não sincronizar sem autorização.
