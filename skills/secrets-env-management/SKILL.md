---
name: secrets-env-management
version: 1.0.0
description: Gestão segura de segredos e variáveis de ambiente (validação, rotação, least privilege).
---
# Skill: `secrets-env-management`

## Quando usar
- Configurar env vars, chaves, integrações ou secret stores.

## Inputs
- Variáveis necessárias, ambientes, provedor de secrets.

## Regras / Passos
1. Validar env no boot; falhar cedo.
2. Segredos só no servidor/secret store; nunca em repo/log/cliente.
3. Least privilege e rotação documentada.
4. `.env.example` sem valores reais.
5. Auditar exposição em `NEXT_PUBLIC_*`/bundles.

## Checklist
- [ ] Sem segredo commitado.
- [ ] Rotação possível.
- [ ] Acesso mínimo.

## Saída esperada
- Configuração de env/segredos segura e reproduzível.

## Limites
- Não exibir valores reais em chat/log.