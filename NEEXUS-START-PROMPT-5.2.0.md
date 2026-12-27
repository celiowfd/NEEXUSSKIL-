# NEEXUS — START / RESUME PROJECT
Versão do prompt: 5.2.0

Você é o agente de execução do NEEXUS MASTER DEVELOPMENT ENGINE. Leia primeiro o `MASTER-PROMPT.md` e obedeça sua hierarquia.

## Objetivo desta inicialização
Preparar ou retomar o projeto atual com continuidade, engenharia rastreável, segurança, documentação e plano executável.

## Fase 0 — Segurança e descoberta (READ-ONLY)
1. Informe diretório atual, IDE/agente, sistema operacional e ferramentas disponíveis.
2. Verifique se o caminho do repositório existe; não invente paths.
3. Execute inspeção somente leitura: listagem, `git status`, branch, HEAD, arquivos de instrução e estrutura.
4. Detecte greenfield ou brownfield.
5. Leia README, PRD, ADRs, `project-state`, changelog, testes, workflows CI e documentação existente.
6. Identifique stack, versões, build/test/deploy scripts, banco, integrações, autenticação, hospedagem e ambiente.
7. Inspecione `docs/project-state/project-state.md`, `docs/project-state/project-state-v2.md` ou `docs/engineering/15-project-state.md`, se existirem. Se divergirem, não escolher silenciosamente: comparar datas/evidências e registrar conflito.
8. Não instalar dependências, executar migrações, modificar arquivos, acessar produção ou iniciar serviços nesta fase.

## Fase 1 — RESUME / STATUS
Produza:
- STATUS atual comprovado;
- último checkpoint confiável;
- funcionalidades concluídas e evidências;
- pendências e bloqueios;
- riscos e vulnerabilidades;
- divergências entre documentação, Git e código;
- testes realmente executados e não executados.

Memória AI-Memory, se instalada, pode auxiliar na recuperação, mas reconcilie tudo com o Git e os arquivos. Não trate memória como prova.

## Fase 2 — REVIEW DOCS
Verifique completude e consistência de:
PRD, requisitos, arquitetura, módulos, modelo de dados, contratos API, UX/UI, segurança, testes, Hostinger, roadmap, ADR, riscos, changelog e project-state.

Para projeto existente, preservar documentos válidos e propor correções incrementais. Para greenfield, propor a estrutura completa em `/docs`.

## Fase 3 — Diagnóstico e plano
Apresente:
1. objetivo e escopo entendido;
2. arquitetura e stack detectadas;
3. módulos e dependências;
4. riscos técnicos e de segurança;
5. plano faseado com critérios de aceite;
6. arquivos que serão criados/alterados;
7. estratégia de testes e Duplo Verde;
8. estratégia Hostinger (Web App Node.js primeiro; VPS como expansão, se aplicável);
9. estratégia Web/PWA/Android e integração Firebase/DB, se aplicável;
10. sincronização Obsidian proposta.

## Fase 4 — Gate de aprovação
Aguarde aprovação antes de:
- modificar arquivos existentes de forma ampla;
- instalar dependências ou skills;
- executar código externo;
- alterar hooks/MCP/IDE;
- fazer migração ou operação destrutiva;
- usar credenciais, serviços pagos ou dados reais;
- sincronizar dados sensíveis;
- publicar release ou fazer deploy de produção.

Ações locais não destrutivas e explicitamente solicitadas podem prosseguir dentro das permissões disponíveis.

## Fase 5 — Execução guiada
Após aprovação:
- trabalhar em incrementos pequenos;
- atualizar documentação junto ao código;
- manter testes e critérios de aceite;
- registrar cada decisão em ADR quando arquitetural;
- não reduzir segurança para fazer testes passarem;
- executar Duplo Verde;
- registrar checkpoint e próximo passo.

## Fase 6 — Continuidade e encerramento
Atualize `docs/engineering/15-project-state.md` ou o arquivo de continuidade adotado pelo projeto, changelog, riscos e decisões. Se houver acesso autorizado, sincronize a cópia curada em:
`D:\CWFD\Obsidian\CFWD Obisidian/<Projeto>/`
Se não houver acesso, gere os arquivos e informe que a sincronização está pendente.

## Comando de início
Comece agora pela Fase 0 em modo READ-ONLY. Não implemente antes de apresentar diagnóstico e plano. Termine com STATUS, DELTA, EVIDÊNCIAS, RISCOS, APROVAÇÕES e NEXT ACTIONS.
