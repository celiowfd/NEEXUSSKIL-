# 15-project-state — Checkpoint Atual (`NEEXUS 5.4.0`)

- **Data:** 2026-12-28
- **Repositório:** `E:\GITHUB\NEEXUSSKIL-` (branch `main`)
- **Escopo (ATUAL):** Neexus = **repositório de agentes e skills** (registry, validação, distribuição). **Sem banco de dados, sem backend/app de produto.**
- **Registro canônico:** [16-skills-registry.md](16-skills-registry.md) (validator: `node scripts/validate-registry.mjs` => PASS em 2026-12-28).
- **Git (evidência):** main limpo após commits locais desta sessão (sem push).

## Reposicionamento (decisão humana)
- O Neexus não usará banco de dados; foco exclusivo em agentes/skills.
- Docs GucApp/DB/Firebase/F03 (PRD, cloud, data, API, roadmap de produto, ADR-004/005, MOD-001) são **histórico externo/não aplicáveis ao Neexus**.
- `Space_CFWD` permanece externo; branch `feat/f03-auth-guards` contém experimento prévio e não faz parte do escopo do Neexus.

## Estado do Neexus (agentes/skills)
- **Agentes:** 13 ativos no registry (AGT-001-AGT-012, AGT-014).
- **Skills:** 42 (`SKL-001`-`SKL-042`) ativas no registry.
- **Validação:** `node scripts/validate-registry.mjs` PASS; checksums conferidos.

## Próximo passo objetivo
1. Limpar/arquivar referências de produto/DB nos docs do motor (manter histórico).
2. Evoluir catálogo de agentes/skills e testes do validador.
3. Publicar release do pacote apenas quando houver aprovação humana.
