# Manifesto
NEEXUS MASTER DEVELOPMENT ENGINE 5.3.0

Pacote documental. AI-Memory não instalado. Deploy e sincronização não executados.

A integridade é registrada em dois arquivos SHA-256:
- `SHA256SUMS`: núcleo, `docs/space/`, `prompts/`, `templates/`, `scripts/` e adaptadores.
- `SHA256SUMS.agents-skills`: `agents/` e `skills/`.

`docs/engineering/` fica de fora porque registra o estado do projeto, que muda sem exigir nova versão.

Conferir: `node scripts/validate-registry.mjs`. Regenerar após uma alteração revisada: `node scripts/validate-registry.mjs --write`.
