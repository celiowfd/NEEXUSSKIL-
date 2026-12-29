# 20-risk-register

| ID | Descrição | Severidade | Mitigação | Status |
|---|---|---|---|---|
| R-001 | Baseline local do produto `E:\GITHUB\Space_CFWD` executada em 2026-12-28 (Node v26.13.1 local, npm 11.20.0): `typecheck` PASS (exit 0), `lint` PASS (exit 0), `test` PASS (exit 0, 4 files/11 tests), `build` PASS (exit 0, Next.js 16.5.2). Ressalvas: ambiente local diverge do target Node 22.x H1; instalação reprodutível (`npm ci`) não comprovada; SAST/SCA/secret-scan/cobertura NOT_RUN; worktree do produto tinha alterações locais preexistentes. | Média | Repetir em Node 22 LTS/CI limpo; rodar `npm.cmd ci`; adicionar SAST/SCA/secret-scan/cobertura; registrar evidências para G01. | Parcialmente mitigado |
| R-002 | `npm.ps1` bloqueado por ExecutionPolicy no PowerShell. | Baixa | Utilizar `npm.cmd`/`npx.cmd` no Windows. | Mitigado |
| R-003 | Conta/plano real Hostinger não verificado (`UNKNOWN`). | Média | Manter `H1` como referência e bloquear deploy real até confirmação de plano/runtime/limites. | Aberto |
| R-004 | Muitos artefatos `.zip` na raiz de `E:\GITHUB\Space_CFWD` (121 arquivos top-level; inclui pacotes externos). | Média | Garantir exclusão no `.gitignore`/pacote de deploy; separar acervo de artefatos de produto; revisar antes de build/deploy H1. | Aberto |
| R-005 | Conflito de papel de `E:\GITHUB\Space_CFWD`: tratado como "produto-alvo (GucApp)" em PRD/roadmap e como "acervo de estudo" no master/START/space docs. | Alta | ADR-003 proposto (produto-alvo com acervo embutido); aguardar aprovação humana. Ajustar docs/gates conforme decisão. | Proposto (aguarda aprovação) |
| R-006 | Inventário/checkpoint Space_CFWD anterior (2026-12-16) estava obsoleto ("vazio"); pode haver outras conclusões stale. | Média | Revalidar S01/S02 com evidência (feito em 2026-12-28, parcial); completar auditoria por item quando houver candidatos a adoção. | Parcialmente mitigado |
| R-007 | `SHA256SUMS.agents-skills` estava modificado localmente sem commit (drift de manifesto após adição de exemplos). | Baixa | Validar e commitar manifesto junto da mudança que o gerou; manter `validate-registry` no fluxo. | Aberto (pendente commit) |
