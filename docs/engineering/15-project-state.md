# 15-project-state — Checkpoint Atual (`NEEXUS 5.4.1`)

- **Data:** 2027-01-02
- **Repositório:** `E:\GITHUB\NEEXUSSKIL-` (branch `main`, sincronizado com `origin/main`)
- **Escopo (ATUAL):** Neexus = **repositório de agentes e skills** (registry, validação, distribuição). **Sem banco de dados, sem backend/app de produto.**
- **Registro canônico:** [16-skills-registry.md](16-skills-registry.md)
- **Validação:** `node scripts/validate-registry.mjs --write` => PASS (13 agentes, 81 skills ativas `SKL-001`–`SKL-081`, +`SKL-000` master).
- **Release:** `v5.4.1` publicada (tag criada/push autorizado). Release notes: [release-notes-5.4.1.md](release-notes-5.4.1.md).

## Reposicionamento (decisão humana)
- O Neexus não usará banco de dados; foco exclusivo em agentes/skills.
- Docs GucApp/DB/Firebase/F03 (PRD, cloud, data, API, roadmap de produto, ADR-004/005, MOD-001) são **histórico externo/não aplicáveis ao Neexus**.
- `Space_CFWD` permanece externo; branch `feat/f03-auth-guards` contém experimento prévio e não faz parte do escopo do Neexus.

## Estado do catálogo
- **Agentes (13):** AGT-001–AGT-012, AGT-014 (AGT-013 reservado/não usado por duplicata histórica evitada).
- **Skills (81 + SKL-000):** SKL-001–SKL-081 ativas; SKL-000 = master prompt.
- **Manifesto:** `catalog.json` (gerado por `scripts/generate-catalog.mjs`, verificado no validador).
- **Navegação:** `docs/engineering/17-skills-catalog-by-category.md` (gerado por `scripts/generate-skill-categories.mjs`).

## Últimas entregas (sessão)
- Lotes de skills até SKL-081 (segurança, API, frontend, DevOps, dados, produto, SaaS, operação).
- `generate-catalog --check` integrado ao `validate-registry`.
- Gerador de índice por categoria.
- Release 5.4.1 preparada, commitada, com tag `v5.4.1` enviada.

## Pendências
### Neexus (opcional)
- Normalizar mojibake/encoding legado em docs antigos (cosmético).
- Continuar expansão curada do catálogo conforme demanda.
- Preparar release 5.4.2 quando houver pacote fechado (tag exige confirmação explícita).

### Externo (GucApp/Space_CFWD) — bloqueado
- F01/G01–G11 pendentes/bloqueados por credenciais, decisões, ambiente Hostinger/Node 22, SCA/SAST/secret-scan dedicado e evidência real. Não executável dentro do Neexus.

## Próximo passo objetivo
1. Continuar loop de catálogo sob demanda (`continua`).
2. Ou iniciar release 5.4.2 (somente com confirmação explícita para tag).