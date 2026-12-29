# G01 — Checklist de Fechamento (Produto GucApp / Space_CFWD)

- **Data:** 2026-12-28
- **Status:** NOT_RUN / IN_PROGRESS
- **Escopo:** fechar F01 com evidência antes de F02 (contratos/design/threat model detalhado).

## Pré-condições
- [x] S00 PASS — Space_CFWD acessível (read-only verificado).
- [x] S01 PASS — inventário top-level coletado.
- [ ] S02 completo — auditoria por item/licença/risco dos candidatos relevantes (50 SKILL.md + zips) / decisão de fronteira.
- [ ] ADR-003 aprovado — papel de Space_CFWD (produto-alvo com acervo embutido).
- [ ] R-003 resolvido/aceito — conta/plano Hostinger confirmado (ou UNKNOWN explicitamente aceito para fase local).

## Baseline técnica (Duplo Verde local)
- [x] `npm.cmd run typecheck` — PASS (exit 0, 2026-12-28).
- [x] `npm.cmd run lint` — PASS (exit 0, 2026-12-28).
- [x] `npm.cmd run test` — PASS (exit 0, 4 files/11 tests, 2026-12-28).
- [x] `npm.cmd run build` — PASS (exit 0, Next.js 16.5.2, 2026-12-28).
- [ ] Ambiente alinhado ao target: Node 22.x LTS (local atual: v26.13.1).
- [ ] Instalação reprodutível: `npm.cmd ci` em ambiente limpo (lockfile íntegro) — não executado (invasivo).
- [ ] Cobertura medida/registrada — BLOCKED local (faltando `@vitest/coverage-v8`; não instalado).

## Segurança / qualidade (V2)
- [x] SAST básico (ESLint) — PASS (exit 0, 2026-12-28). Regras de segurança específicas: NOT_RUN.
- [x] SCA / dependências vulneráveis (`npm.cmd audit --json`) — PASS (exit 0, 0 vulnerabilities; 501 deps totais; 2026-12-28).
- [x] Secret scanning (varredura local por padrões, 2026-12-28) — **PASS com ressalva**: 68 matches de padrão encontrados, todos em diretórios de acervo/pacotes embutidos (`agency-agents`, `ai-memory`, `graphify`, `invoiceninja`, etc.); **0 matches no código do produto (`app/`, `components/`, `lib/`)**. Matches aparentam fixtures/exemplos/docs de terceiros; revisar antes de qualquer adoção de acervo. Não substituir por secret scanner dedicado.
- [x] Revisão rápida de rotas API existentes (2026-12-28) — **FINDING**: `POST /api/v1/nuclei` e `PATCH /api/v1/tenant/theme` não exigem auth/tenant; `nuclei` POST passa contexto `null` ao create. GET `/api/v1/nuclei` fail-closed 401. Sem rate limit/CSRF/CSP evidenciado nas rotas. Ver R-008.
- [ ] Testes negativos de autorização/tenant (quando módulo existir) — NOT_RUN (bloqueado por ausência de auth).

## Documentação / decisão
- [ ] `15-project-state.md` atualizado com evidências e decisão R-005.
- [ ] ADR-003 aprovado/rejeitado.
- [ ] G01 declarado PASS/FAIL/BLOCKED com evidências (sem afirmar PASS sem logs).

## Comandos de evidência (Windows, no repo do produto)
```powershell
cd E:\GITHUB\Space_CFWD
node -v
npm.cmd -v
npm.cmd ci
npm.cmd run typecheck
npm.cmd run lint
npm.cmd run test
npm.cmd run build
```
Registrar exit code, resumo de saída e data. Não incluir segredos em logs.
