---
name: security-headers-csp
version: 1.0.0
description: Baseline de headers de segurança, CSP, cookies e CORS para apps web.
---
# Skill: `security-headers-csp`

## Quando usar
- Configurar/revisar headers de segurança em web app/API.

## Inputs
- Domínios, origem de assets/scripts, requisitos de auth/cookies.

## Regras / Passos
1. Definir CSP mínima (default-src 'self'; restringir script/style/connect/img/font).
2. HSTS (TLS), `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`, frame policy.
3. Cookies: `Secure`, `HttpOnly`, `SameSite` conforme fluxo.
4. CORS explícito por origem/método/header (sem `*` com credenciais).
5. Validar em staging (CSP report/enforce).

## Checklist
- [ ] Sem `unsafe-inline` sem justificativa.
- [ ] Sem segredo no cliente.
- [ ] CORS mínimo necessário.
- [ ] Cache de respostas sensíveis = no-store.

## Saída esperada
- Política de headers/CSP documentada e aplicada.

## Limites
- Ajustar por stack/CDN; confirmar suporte da plataforma.