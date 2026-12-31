---
name: docker-h2-deploy
version: 1.0.0
description: Deploy Docker/Compose em VPS H2 com healthcheck, rollback e limites operacionais.
---
# Skill: `docker-h2-deploy`

## Quando usar
- Deploy de app/worker em VPS (H2) com Docker.

## Inputs
- Imagem/compose, envs, portas, healthcheck, storage.

## Regras / Passos
1. Compose com `healthcheck`, `restart`, limites de recurso e redes explícitas.
2. Segredos via env/secret store (não no image/repo).
3. Migração/boot separados do request path.
4. Deploy com rollback (tag anterior/imagem anterior).
5. Logs/monitoramento e backup de volumes.

## Checklist
- [ ] Healthcheck verde.
- [ ] Rollback testado.
- [ ] Sem portas desnecessárias.
- [ ] Backup/restore definido.

## Saída esperada
- Deploy H2 reproduzível com rollback.

## Limites
- Requer VPS/SSH/Docker reais para PASS.