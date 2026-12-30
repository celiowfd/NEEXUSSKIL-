# Release Notes — Neexus 5.4.0

- **Data:** 2026-12-30
- **Tipo:** release local (sem push remoto)
- **Escopo:** repositório de agentes e skills (sem DB/app/produto)

## Destaques
- Reposicionamento do Neexus como catálogo de agentes/skills.
- 11 agentes e 27 skills validados no registry.
- Templates Neexus (agente/skill/import checklist).
- Curadoria OSS (top 10) registrada sem importação em massa.
- Novos: `catalog-curator` (AGT-011), `pr-audit-gate` (SKL-023), `security-audit-gate` (SKL-024), `release-governance` (SKL-025), `oss-import-curation` (SKL-026), `skill-authoring-neexus` (SKL-027).

## Validação
- `node scripts/validate-registry.mjs --write` PASS (11 agentes, 27 skills).

## Pendências
- Push/tag remoto: **não executado** (aguarda aprovação explícita).