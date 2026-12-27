---
name: wordpress-rest-headless
version: 1.0.0
description: Integração WordPress via REST API e webhooks autenticados separando domínio editorial e transacional.
---
# Skill: `wordpress-rest-headless`

## Regras
1. Separar domínio editorial (WordPress) do domínio transacional (API/banco principal).
2. Usar webhooks autenticados e menor privilégio; nunca publicar `wp-config.php` ou dumps.
3. Manter plugins aprovados e atualizados antes de qualquer release.
