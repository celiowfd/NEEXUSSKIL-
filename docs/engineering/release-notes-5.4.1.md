# Release Notes - 5.4.1

Data: 2026-03-13

## Resumo
- Expansão do catálogo Neexus (agentes/skills) com foco em segurança, operação, frontend e governança.
- Manifesto machine-readable (`catalog.json`) + validação `generate-catalog --check` integrada ao `validate-registry`.
- Sem banco de dados, sem app de runtime; repositório de agentes/skills.

## Destaques
- Novos agentes: `frontend-design-specialist` (AGT-012), `qa-automation` (AGT-014).
- Novas skills (27): SKL-028..SKL-051 (dashboard scaffold, worktrees, API/observability, DB migrations safe, form/table patterns, Next.js H1 hardening, OSS bootstrap, CI quality gates, security headers/CSP, Supabase RLS multi-tenant, Docker H2 deploy, incident runbook, webhook idempotency, feature flags, LGPD, a11y, web vitals, backup/restore drill, dependency upgrade, secrets/env, tech debt triage, rate limiting, cache/CDN, error boundary UX).
- Correções: duplicatas evitadas (api-contract-openapi já existia como SKL-015; backend-architect já existia como AGT-004); restauração de encoding/linhas de registry.

## Validação
- `node scripts/validate-registry.mjs --write` => PASS (13 agentes, 51 skills; +SKL-000 no registry).
- `node scripts/generate-catalog.mjs --check` => PASS.

## Riscos / Limites
- Skills de DB/Supabase/Hostinger/VPS são especializações; exigem ambiente real para PASS operacional.
- Sem SAST/SCA dedicado além de checks locais quando aplicável.