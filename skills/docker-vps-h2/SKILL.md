---
name: docker-vps-h2
version: 1.0.0
description: Empacotamento Docker multi-stage não-root e Docker Compose para expansão VPS (H2).
---
# Skill: `docker-vps-h2`

## Quando usar
- Quando H1 não atender e houver necessidade de VPS/containers.

## Inputs
- Requisitos de runtime, serviços, rede, volumes, limites.

## Regras
1. Usar Dockerfile multi-stage com usuário não-root e runtime LTS.
2. Nunca expor portas de banco/serviços internos ou socket Docker à internet.
3. Incluir healthcheck, limites de memória/CPU e volumes persistentes.

## Checklist
- [ ] Secrets via env/secret store.
- [ ] Healthcheck e restart policy.
- [ ] Backup/restore de volumes.

## Saída esperada
- Stack Docker segura e operável.

## Limites
- Especialização opcional; usar somente com aprovação de infra.
