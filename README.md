# NEEXUS — Repositório de Agentes e Skills — 5.4.0

Repositório canônico do Neexus para **agentes e skills** reutilizáveis em projetos com IA. **Escopo atual:** catálogo, governança, validação e distribuição de agentes/skills (sem banco de dados e sem app de produto neste repo).

## Conteúdo
- [MASTER-PROMPT.md](MASTER-PROMPT.md): regras normativas do agente, fonte única.
- [START.md](START.md) e [RESUME.md](RESUME.md): inicialização e retomada.
- [AGENT.md](AGENT.md), [AGENTS.md](AGENTS.md) e [CLAUDE.md](CLAUDE.md): agente master e adaptadores.
- [agents/](agents/README.md): agentes especializados.
- [skills/](skills/README.md): skills reutilizáveis.
- [docs/engineering/](docs/engineering/00-index.md): documentação, registro e estado do projeto.
- [docs/space/](docs/space/00-index.md): curadoria do acervo Space_CFWD.
- [prompts/](prompts/): prompts especializados de execução.
- [templates/](templates/README.md): modelos operacionais.
- [VERSIONING.md](VERSIONING.md) e [CHANGELOG.md](CHANGELOG.md): versionamento e histórico.

## Uso
1. Use este repo como fonte canônica de agentes/skills.
2. Para consumir em um projeto: copie/referencie os arquivos necessários e siga o registry/checksums.
3. Para evoluir o catálogo: edite o agente/skill, atualize registry/docs e rode a validação.
4. Não declarar testes/validações sem evidência. Aprovação humana para mudanças normativas/publicação.

## Validação
`node scripts/validate-registry.mjs` confere registro, versões, links, seções citadas e checksums. Depois de uma alteração revisada, execute com `--write` para atualizar os checksums. Testes do validador: `node --test scripts/validate-registry.test.mjs`.

A versão 5.4.0 é uma base documental. Não representa instalação do ai-memory nem validação de um projeto específico.
