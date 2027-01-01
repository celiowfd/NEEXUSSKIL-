---
name: secure-session-management
version: 1.0.0
description: Gestão segura de sessão (cookies/tokens, expiração, rotação e revogação).
---
# Skill: `secure-session-management`

## Quando usar
- Login, logout, refresh de sessão, proteção de rotas.

## Inputs
- Método de auth, TTL, requisitos de revogação.

## Regras / Passos
1. Sessão server-side ou tokens com validação segura.
2. Cookies `HttpOnly`, `Secure`, `SameSite` corretos.
3. Rotação em login/elevação de privilégio.
4. Logout invalida sessão; expiração e revogação definidas.
5. CSRF conforme fluxo.

## Checklist
- [ ] Sem token em localStorage sem necessidade.
- [ ] 401/403 padronizados.
- [ ] Sessão não fixa.

## Saída esperada
- Sessão segura e previsível.

## Limites
- Depende do provedor/stack de auth.