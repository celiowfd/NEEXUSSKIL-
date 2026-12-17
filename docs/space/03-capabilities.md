# Taxonomia de habilidades e componentes (alvos de busca, não achados)
| Família | Procurar e avaliar |
|---|---|
| Engenharia | scaffolding, SDD/TDD, AST, refatoração, CI, Git, documentação |
| Agentes | planner, executor, evaluator, router, MCP, memória, tool schemas, budgets |
| Backend | auth, RBAC, tenant, CRUD, REST, validação, idempotência, jobs, logs |
| Frontend | design tokens, formulários, tabelas, gráficos, estados, acessibilidade, cache |
| CRM | contatos, empresas, leads, pipeline, negócios, tarefas, atividades, dedupe, permissões, import/export, auditoria |
| Conteúdo | briefing, pesquisa, roteiro, copy, calendário, geração de mídia, revisão editorial, aprovação, publicação autorizada, direitos de ativos |
| IA | Llama, RAG, embeddings, avaliação, adapters, guardrails, custo e privacidade |
| Dados | MySQL, Firebase, ORM, migrations, backup, sync, integridade |
| Plataformas | PWA, Android Java, WordPress, webhooks, push, offline |
| Operação | Hostinger H1, H2 Docker, logs, health, rollback, monitoramento |
| Segurança | OWASP, Mano Davin se fonte original localizada, SAST, SCA, secret scan, threat model |

Para CRM, testar isolamento de tenant, deduplicação, histórico de estágio, autorização por papel e exportação; para conteúdo, revisão humana, proveniência e prevenção de publicação involuntária. Para agentes, testar permissões e resistência a instruções injetadas. Para cada família, mapear RF/UC/MOD real; não adicionar funcionalidade fora do escopo só porque existe no acervo. Se nenhuma evidência encontrada, registrar NOT_FOUND com cobertura correspondente.
