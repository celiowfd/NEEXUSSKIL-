# Changelog
## 5.4.1
- Catálogo expandido para 13 agentes e 51 skills (+SKL-000 template).
- Adicionado `catalog.json` e `generate-catalog --check` integrado ao validador.
- Novas skills de segurança, operação, frontend, dados e governança.
- Release notes: `docs/engineering/release-notes-5.4.1.md`.

## 5.4.0
- Neexus reposicionado como **repositório de agentes e skills** (sem DB/app/produto no escopo).
- Agentes normalizados (template padrão) e adicionado `catalog-curator` (AGT-011).
- Skills normalizadas e adicionadas: `pr-audit-gate`, `security-audit-gate`, `release-governance`, `oss-import-curation`, `skill-authoring-neexus` (SKL-023..027).
- Templates de agente/skill/checklist de importação OSS adicionados.
- Curadoria OSS registrada (Space_CFWD/web) e docs históricos de produto marcados como N/A.

## 5.3.0 (candidata)
- Master Prompt unificado: a estrutura e a numeração da 5.1.0 voltam a valer (fases, gates, Hostinger First e Space_CFWD), com os acréscimos da 5.2.0 incorporados.
- Vindos da 5.2.0: hierarquia de autoridade, checklist de regressão OWASP, regras de Git, AI-Memory (seção 17) e ciclo de 24 horas (seção 18).
- A lista de documentos segue a da 5.1.0, que é a usada em `docs/engineering/`. A lista alternativa da 5.2.0 foi descartada.
- Removidas as cópias `MASTER-PROMPT (1).md` e `MASTER-PROMPT (2).md`; o histórico do Git as preserva.
- README deixa de citar arquivos e pastas inexistentes.
- `validate-registry.mjs` agora confere checksums em vez de regravá-los e valida registro, versões, links e seções citadas.
- Skills `multi-tenant-mysql`, `auth-oidc-session`, `hostinger-first-deploy` e `theme-engine-5` na versão 1.1.0, com exemplos, comandos e testes executados no CI.
- Node 22 adotado como versão do projeto (`docs/engineering/02-cloud.md`).

## 5.2.0
- Consolidado Master Prompt e Start Prompt.
- Incluídas diretrizes Hostinger Web App Node.js e expansão VPS.
- Definida arquitetura híbrida Web/PWA/Android.
- Incluídos gates DevSecOps, Duplo Verde e documentação por projeto.
- Incorporada política de integração opcional AI-Memory com aprovação humana.
- Formalizada sincronização curada com Obsidian.
