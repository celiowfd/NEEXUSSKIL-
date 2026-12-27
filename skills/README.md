# Catálogo de Skills — NEEXUS SKILL PRIME

| ID | Skill | Prioridade | Foco |
|---|---|---|---|
| `SKL-001` | [multi-tenant-mysql](multi-tenant-mysql/SKILL.md) | P0 | Isolamento `tenant_id` em MySQL/MariaDB |
| `SKL-002` | [theme-engine-5](theme-engine-5/SKILL.md) | P0 | Motor único de 5 temas + claro/escuro |
| `SKL-003` | [hostinger-first-deploy](hostinger-first-deploy/SKILL.md) | P0 | Deploy Hostinger `H1` -> `H2` com gates |
| `SKL-004` | [code-review-akita](code-review-akita/SKILL.md) | P1 | Revisão 5 Portas Akita Way & Clean Code |
| `SKL-005` | [playwright-e2e-wcag](playwright-e2e-wcag/SKILL.md) | P1 | E2E Playwright & WCAG 2.2 AA |
| `SKL-006` | [obsidian-circuit-sync](obsidian-circuit-sync/SKILL.md) | P1 | Sincronização segura para vault Obsidian |
| `SKL-007` | [shadcn-tailwind-ui](shadcn-tailwind-ui/SKILL.md) | P2 | Componentes `shadcn/ui` + Tailwind 4 |
| `SKL-008` | [ux-states-and-a11y](ux-states-and-a11y/SKILL.md) | P2 | Estados completos de UI & acessibilidade |
| `SKL-009` | [motion-microinteractions](motion-microinteractions/SKILL.md) | P2 | `framer-motion` + `useReducedMotion` |
| `SKL-010` | [auth-oidc-session](auth-oidc-session/SKILL.md) | P3 | OIDC/Auth.js server-side & cookies seguros |
| `SKL-011` | [hybrid-billing-idempotency](hybrid-billing-idempotency/SKILL.md) | P3 | Cobrança híbrida & `idempotency_key` |
| `SKL-012` | [lgpd-audit-trail](lgpd-audit-trail/SKILL.md) | P3 | LGPD, menores e `audit_logs` imutáveis |
| `SKL-013` | [ci-cd-github-actions](ci-cd-github-actions/SKILL.md) | P4 | Pipeline CI/CD com Duplo Verde |
| `SKL-014` | [docker-vps-h2](docker-vps-h2/SKILL.md) | P4 | Docker não-root para Hostinger VPS (`H2`) |
| `SKL-015` | [api-contract-openapi](api-contract-openapi/SKILL.md) | P4 | Contratos REST/OpenAPI e idempotência |
| `SKL-016` | [tdd-red-green-refactor](tdd-red-green-refactor/SKILL.md) | P4 | Ciclo TDD Red-Green-Refactor |
| `SKL-017` | [ai-prompt-safety](ai-prompt-safety/SKILL.md) | P4 | Proteção contra prompt injection e schema |
| `SKL-018` | [agent-orchestration-swarm](agent-orchestration-swarm/SKILL.md) | P4 | Orquestração Planner -> Executor -> Evaluator |
| `SKL-019` | [pwa-offline-sync](pwa-offline-sync/SKILL.md) | P4 | PWA offline-first, IndexedDB e fila de sync |
| `SKL-020` | [android-java-bridge](android-java-bridge/SKILL.md) | P4 | Android Java, Room, WorkManager & Keystore |
| `SKL-021` | [db-migration-backup](db-migration-backup/SKILL.md) | P4 | Migrações expand/contract e teste de restore |

## Skills com exemplos testados

`multi-tenant-mysql`, `auth-oidc-session`, `hostinger-first-deploy` e `theme-engine-5` trazem código pronto para adaptar, comandos e testes que rodam sem instalar dependências (Node >= 22.18):

```sh
node --test "skills/**/*.test.ts" "skills/**/*.test.mjs"
```

Os exemplos importam com extensão `.ts` para rodar direto no Node. Ao copiar para um app Next.js, remova a extensão dos imports ou ative `allowImportingTsExtensions` no `tsconfig.json`.
