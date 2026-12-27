# NEEXUS MASTER DEVELOPMENT ENGINE — 5.3.0

Pacote canônico para iniciar, desenvolver, validar, documentar e manter aplicativos com IA.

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
1. Copie o pacote para o repositório do projeto ou mantenha-o como template central.
2. Execute `START.md` na IDE ou agente escolhido; para retomar, use `RESUME.md`.
3. O agente deve primeiro inspecionar o repositório e apresentar diagnóstico e plano.
4. Não sobrescrever código nem declarar testes ou deploy executados sem evidência.
5. Aprovação humana obrigatória para mudanças normativas, produção, credenciais, custos e migrações destrutivas.

## Validação
`node scripts/validate-registry.mjs` confere registro, versões, links, seções citadas e checksums. Depois de uma alteração revisada, execute com `--write` para atualizar os checksums. Testes do validador: `node --test scripts/validate-registry.test.mjs`.

A versão 5.3.0 é uma base documental. Não representa instalação do ai-memory nem validação de um projeto específico.
