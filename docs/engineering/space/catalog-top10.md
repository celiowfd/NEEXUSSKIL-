# Space_CFWD — Top 10 candidatos OSS para Neexus (curadoria)

- **Data:** 2026-12-30
- **Escopo:** documentação/curadoria apenas. **Nenhum código/prompt importado.**
- **Fonte local:** `E:\GITHUB\Space_CFWD` (read-only). **Fonte web:** GitHub/ai-memory site (consulta pública).

## Critérios
- Relevância para Neexus (agentes/skills)
- Licença/proveniência verificável
- Qualidade/estrutura do formato (agent/persona, SKILL.md, AGENTS.md, runbook)
- Risco de supply chain/prompt injection

## Top 10

| # | Candidato | Tipo | Licença (evidência) | O que aproveitar | Risco | Decisão |
|---|---|---|---|---|---|---|
| 1 | `agency-agents` | repo dir | MIT (`agency-agents/LICENSE`) | 330 agentes persona + runbooks/integrações | volume/qualidade variável | CANDIDATO (seleção manual) |
| 2 | `my-skills` | repo dir | público; `humanizer` MIT | 24 skills práticas (pr/issue/security/release/worktrees) | licenças por subdir inconsistentes | CANDIDATO (prioritário) |
| 3 | `ai-memory` | repo dir | MIT | skills handoff/retrieval + padrão trust boundary | complexidade operacional | CANDIDATO (somente padrão/skill opcional) |
| 4 | `agency-agents-main.zip` | zip | MIT | snapshot | duplicado do dir | REFERÊNCIA |
| 5 | `superpowers-main.zip` | zip | LICENSE presente | 15 skills workflow | proveniência de conteúdo | CANDIDATO seletivo |
| 6 | `gstack-main.zip` | zip | LICENSE presente | 77 skills | sobreposição/volume | CANDIDATO seletivo |
| 7 | `agentic-awesome-skills-main.zip` | zip | LICENSE presente | 12101 SKILL.md | volume/proveniência mista | MINERAÇÃO apenas |
| 8 | `hermes-agent-main.zip` | zip | LICENSE presente | 185 skills + AGENTS hub | complexidade | REFERÊNCIA arquitetural |
| 9 | `marketingskills-main.zip` + `impeccable-main.zip` | zips | LICENSE presente | packs domínio | fora do foco atual | BACKLOG |
| 10 | `graphify` | repo dir | Apache-2.0 + MIT | skill tool-backed | dependências Python | REFERÊNCIA |

## Não importar (até validar licença)
- `agent-skills-main.zip`, `get-shit-done-skills-main.zip`, `skills-main.zip`, `andrej-karpathy-skills-main.zip` (sem LICENSE clara na raiz pelo índice).

## Seleção inicial recomendada (5 alvos Neexus)
1. **PR/Code review gate** — base: `my-skills/pr-audit` + `code-review-akita` (Neexus).
2. **Security audit** — base: `my-skills/security-audit` + `security-auditor` (Neexus).
3. **Release/checksums** — base: `my-skills/release` + `release-manager` (Neexus).
4. **QA evidence/double-green** — base: `qa-double-green` (Neexus) + padrões agency-agents.
5. **UX/UI gate** — base: `ux-architect`/`ui-finish-gate-reviewer` (Neexus) + padrões agency-agents.

## Próximo passo (requer aprovação)
- Normalizar 1 skill por vez (começando por `pr-audit`/`security-audit` adaptados), com auditoria de prompt/licença, checksum e registro no `16-skills-registry.md`. Sem importação em massa.
