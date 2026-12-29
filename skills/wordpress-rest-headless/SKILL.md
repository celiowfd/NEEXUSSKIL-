---
name: wordpress-rest-headless
version: 1.0.0
description: Integração WordPress via REST API e webhooks autenticados separando domínio editorial e transacional.
---
# Skill: `wordpress-rest-headless`

## Quando usar
- Projetos que usam WordPress como CMS headless.

## Inputs
- Endpoints WP, credenciais (secret store), modelo editorial.

## Regras
1. Separar domínio editorial (WordPress) do transacional (API/banco principal).
2. Usar webhooks autenticados e menor privilégio; nunca publicar `wp-config.php` ou dumps.
3. Manter plugins aprovados e atualizados antes de release.

## Checklist
- [ ] Auth/assinatura de webhook.
- [ ] Sem segredos em repo.
- [ ] Fallback/erros tratados.

## Saída esperada
- Integração headless segura.

## Limites
- Especialização opcional; N/A para Neexus.
