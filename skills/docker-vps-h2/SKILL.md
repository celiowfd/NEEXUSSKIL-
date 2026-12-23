---
name: docker-vps-h2
version: 1.0.0
description: Empacotamento Docker multi-stage não-root e Docker Compose para expansão Hostinger VPS (H2).
---
# Skill: `docker-vps-h2`

## Regras
1. Usar Dockerfile multi-stage com usuário não-root e runtime Node.js LTS.
2. Nunca expor portas de banco de dados (MySQL/Redis) ou socket Docker à internet.
3. Incluir `healthcheck`, limites de memória/CPU e volumes persistentes para dados.
