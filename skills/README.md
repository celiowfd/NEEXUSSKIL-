# Catálogo de Skills — NEEXUS

Catálogo de skills do Neexus (repo de agentes e skills). Skills marcadas como especialização são opcionais conforme o projeto consumidor.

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
| `SKL-022` | [wordpress-rest-headless](wordpress-rest-headless/SKILL.md) | P4 | WordPress REST/webhooks sem misturar domínios |
| SKL-023 | [pr-audit-gate](pr-audit-gate/SKILL.md) | P1 | Audit de PR/diff com trust boundary |
| SKL-024 | [security-audit-gate](security-audit-gate/SKILL.md) | P1 | Auditoria de seguran�a baseada em evid�ncia |
| SKL-025 | [release-governance](release-governance/SKILL.md) | P1 | Governan�a de release/checksums/gates |
| SKL-026 | [oss-import-curation](oss-import-curation/SKILL.md) | P1 | Curadoria segura de importa��o OSS |
| SKL-027 | [skill-authoring-neexus](skill-authoring-neexus/SKILL.md) | P1 | Cria��o/normaliza��o de skills no padr�o Neexus |
| SKL-028 | [dashboard-crud-scaffold](dashboard-crud-scaffold/SKILL.md) | P2 | Scaffold CRUD dashboard (Next/shadcn/TanStack/Zod) |
| SKL-029 | [git-worktrees-lanes](git-worktrees-lanes/SKILL.md) | P2 | Worktrees/lanes seguras para trabalho paralelo |
| SKL-030 | [api-error-observability](api-error-observability/SKILL.md) | P2 | Erros/logs/request-id/healthcheck |
| SKL-031 | [db-schema-migration-safe](db-schema-migration-safe/SKILL.md) | P2 | Migrations expand/contract/rollback |
| SKL-032 | [frontend-form-table-patterns](frontend-form-table-patterns/SKILL.md) | P2 | RHF+Zod+TanStack Table patterns |
| `SKL-033` | [nextjs-h1-hardening](nextjs-h1-hardening/SKILL.md) | P2 | Hardening Next.js/H1 |
| `SKL-034` | [open-source-bootstrap](open-source-bootstrap/SKILL.md) | P1 | Bootstrap de projeto a partir de base OSS |
| `SKL-035` | [ci-quality-gates](ci-quality-gates/SKILL.md) | P1 | Gates local/CI com evid?ncia |
| `SKL-036` | [security-headers-csp](security-headers-csp/SKILL.md) | P1 | Headers/CSP/cookies/CORS |
| `SKL-037` | [supabase-rls-multitenant](supabase-rls-multitenant/SKILL.md) | P2 | RLS multi-tenant (Supabase/Postgres) |
| `SKL-038` | [docker-h2-deploy](docker-h2-deploy/SKILL.md) | P2 | Deploy Docker/VPS H2 com rollback |
| `SKL-039` | [incident-runbook](incident-runbook/SKILL.md) | P1 | Triagem/mitiga??o/postmortem |
| `SKL-040` | [webhook-idempotency](webhook-idempotency/SKILL.md) | P1 | Webhook seguro e idempotente |
| `SKL-041` | [feature-flag-rollout](feature-flag-rollout/SKILL.md) | P2 | Flags, rollout gradual e kill switch |
| `SKL-042` | [data-privacy-lgpd](data-privacy-lgpd/SKILL.md) | P1 | Privacidade/LGPD m?nima |
| `SKL-043` | [accessibility-a11y-check](accessibility-a11y-check/SKILL.md) | P1 | Acessibilidade WCAG b?sica |
| `SKL-044` | [performance-web-vitals](performance-web-vitals/SKILL.md) | P2 | Web Vitals e or?amento |
| `SKL-045` | [backup-restore-drill](backup-restore-drill/SKILL.md) | P1 | Backup/restore com RPO/RTO |
| `SKL-046` | [dependency-upgrade-safe](dependency-upgrade-safe/SKILL.md) | P1 | Upgrade seguro de depend?ncias |
| `SKL-047` | [secrets-env-management](secrets-env-management/SKILL.md) | P1 | Segredos/env/rota??o |
| `SKL-048` | [tech-debt-triage](tech-debt-triage/SKILL.md) | P2 | Triagem de d?vida t?cnica |
| `SKL-049` | [api-rate-limiting](api-rate-limiting/SKILL.md) | P1 | Rate limit/throttling/429 |
| `SKL-050` | [caching-cdn-strategy](caching-cdn-strategy/SKILL.md) | P2 | Cache/CDN/invalida??o segura |
| `SKL-051` | [error-boundary-ux](error-boundary-ux/SKILL.md) | P2 | Error boundaries e fallback UX |
| `SKL-052` | [file-upload-safe](file-upload-safe/SKILL.md) | P1 | Upload seguro e acesso controlado |
| `SKL-053` | [email-transactional](email-transactional/SKILL.md) | P2 | E-mail transacional confi?vel |
| `SKL-054` | [i18n-localization](i18n-localization/SKILL.md) | P2 | i18n/locale/fallback |
| `SKL-055` | [search-indexing](search-indexing/SKILL.md) | P2 | Busca/indexa??o segura |
| `SKL-056` | [pdf-report-export](pdf-report-export/SKILL.md) | P2 | Exporta??o PDF/relat?rios |
| `SKL-057` | [background-jobs-queue](background-jobs-queue/SKILL.md) | P1 | Jobs/filas/retry/idempot?ncia |
| `SKL-058` | [admin-rbac-audit-log](admin-rbac-audit-log/SKILL.md) | P1 | RBAC admin + audit log |
| `SKL-059` | [feature-mvp-slice](feature-mvp-slice/SKILL.md) | P1 | MVP vertical por valor |
| `SKL-060` | [multi-tenant-saas](multi-tenant-saas/SKILL.md) | P1 | Padr?es SaaS multi-tenant |
| `SKL-061` | [payment-checkout-integration](payment-checkout-integration/SKILL.md) | P1 | Checkout/pagamento/webhook |
| `SKL-062` | [analytics-instrumentation](analytics-instrumentation/SKILL.md) | P2 | Eventos/analytics com privacidade |
| `SKL-063` | [content-seo](content-seo/SKILL.md) | P2 | SEO t?cnico e conte?do |
| `SKL-064` | [notifications-push-inapp](notifications-push-inapp/SKILL.md) | P2 | Notifica??es push/in-app |
| `SKL-065` | [onboarding-empty-states](onboarding-empty-states/SKILL.md) | P2 | Onboarding e empty states |
| `SKL-066` | [healthcheck-readiness](healthcheck-readiness/SKILL.md) | P1 | Liveness/readiness |
| `SKL-067` | [audit-trail-compliance](audit-trail-compliance/SKILL.md) | P1 | Trilha de auditoria/compliance |
| `SKL-068` | [import-export-csv](import-export-csv/SKILL.md) | P2 | Import/export CSV seguro |
| `SKL-069` | [slo-sli-observability](slo-sli-observability/SKILL.md) | P2 | SLO/SLI e alertas |
| `SKL-070` | [api-versioning-deprecation](api-versioning-deprecation/SKILL.md) | P1 | Versionamento/deprecia??o de API |
| `SKL-071` | [tenant-onboarding-provisioning](tenant-onboarding-provisioning/SKILL.md) | P1 | Provisionamento de tenant |
| `SKL-072` | [secure-session-management](secure-session-management/SKILL.md) | P1 | Sess?o/cookies/tokens seguros |
| `SKL-073` | [data-migration-etl](data-migration-etl/SKILL.md) | P2 | Migra??o/ETL com reconcilia??o |
| `SKL-074` | [frontend-state-management](frontend-state-management/SKILL.md) | P2 | Estado frontend previs?vel |
| `SKL-075` | [api-mocking-contract-tests](api-mocking-contract-tests/SKILL.md) | P1 | Mocks e contract tests de API |
| `SKL-076` | [cron-scheduler-safe](cron-scheduler-safe/SKILL.md) | P2 | Cron/scheduler idempotente |
| `SKL-077` | [billing-subscription-lifecycle](billing-subscription-lifecycle/SKILL.md) | P1 | Ciclo de assinatura/cobran?a |
| `SKL-078` | [media-image-optimization](media-image-optimization/SKILL.md) | P2 | Otimiza??o de imagens/m?dia |
| `SKL-079` | [dns-domain-ssl](dns-domain-ssl/SKILL.md) | P2 | DNS/dom?nio/TLS |
| `SKL-080` | [load-testing-capacity](load-testing-capacity/SKILL.md) | P2 | Carga/capacidade |
| `SKL-081` | [content-moderation-workflow](content-moderation-workflow/SKILL.md) | P2 | Modera??o de conte?do |
