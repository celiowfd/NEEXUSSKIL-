---
name: auth-oidc-session
version: 1.0.0
description: Autenticação OIDC/Auth.js com sessão server-side, cookies HttpOnly/Secure/SameSite e extração segura de tenant_id e role.
---
# Skill: `auth-oidc-session`

## Regras
1. Nunca simular autenticação ou hardcodar credenciais padrão.
2. Sessão validada no servidor; `tenant_id` e `role` sempre derivados da credencial verificada.
3. Cookies com `HttpOnly`, `Secure`, `SameSite` e proteção CSRF quando aplicável.
