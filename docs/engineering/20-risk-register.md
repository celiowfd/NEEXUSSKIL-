# 20-risk-register

| ID | Descrição | Severidade | Mitigação | Status |
|---|---|---|---|---|
| R-001 | Contexto GucApp/Space_CFWD (baseline/build/test) — externo ao Neexus. | Baixa | Não aplicar ao Neexus; manter apenas como histórico. | N/A para Neexus |
| R-002 | `npm.ps1` bloqueado por ExecutionPolicy no Windows. | Baixa | Utilizar `npm.cmd`/`npx.cmd` no Windows. | Mitigado |
| R-003 | Hostinger/Firebase/DB — não aplicável ao escopo atual do Neexus (repo de agentes/skills). | Baixa | Reabrir apenas se escopo mudar. | N/A para Neexus |
| R-004 | Zips/artefatos externos em Space_CFWD — externo ao Neexus. | Baixa | Tratar no repo externo se/quando aplicável. | N/A para Neexus |
| R-005 | Ambiguidade de escopo Space_CFWD vs Neexus. | Alta | Decisão humana: Neexus = somente agentes/skills, sem DB. Docs de produto marcadas como histórico. | Mitigado |
| R-006 | Inventário Space_CFWD desatualizado (histórico). | Baixa | Relevante só se curadoria externa for retomada. | N/A para Neexus |
| R-007 | `SHA256SUMS.agents-skills` drift. | Baixa | Validar/commitar manifesto. | Fechado (7dbaceb) |
| R-008 | Achados de API GucApp (externo ao Neexus). | Baixa | Tratar no repo do produto, fora do escopo Neexus. | N/A para Neexus |
