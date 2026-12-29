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
- [ ] Instalação reprodutível: `npm.cmd ci` em ambiente limpo (lockfile íntegro).
- [ ] Cobertura medida/registrada (meta domínio inicial 80% conforme master, ajustável por ADR).

## Segurança / qualidade (V2)
- [ ] SAST (lint security rules / análise estática) — NOT_RUN.
- [ ] SCA / dependências vulneráveis — NOT_RUN.
- [ ] Secret scanning — NOT_RUN.
- [ ] Revisão de headers/CORS/CSP/CSRF para rotas existentes — NOT_RUN.
- [ ] Testes negativos de autorização/tenant (quando módulo existir) — NOT_RUN.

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
