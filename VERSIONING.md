# Política obrigatória de versionamento
Versão atual: 5.3.0 (candidata, não publicada).
- PATCH: correção compatível sem nova capacidade; MINOR: capacidade compatível; MAJOR: mudança incompatível de contratos ou governança.
- Antes de alterar: conferir VERSION, tags, histórico, manifesto e git status; se houver versão superior ou colisão, parar e reconciliar. Não sobrescrever arquivos locais divergentes.
- Preparar release em branch autorizada; atualizar VERSION, AGENT.md, cabeçalho MASTER-PROMPT.md, metadados dos adaptadores, CHANGELOG.md e README quando necessário. Registrar motivo, arquivos, compatibilidade, migração, evidências e riscos.
- Regenerar os manifestos SHA-256 (`SHA256SUMS` e `SHA256SUMS.agents-skills`) com `node scripts/validate-registry.mjs --write`; sem `--write` o script apenas confere e falha se algo divergir. Validar links, versões, integridade, smoke de START/RESUME e instalação em workspace temporário, sem credenciais. Marcar testes não executados como NOT_RUN.
- Solicitar revisão humana; commit e tag anotada `neexus-master/vX.Y.Z` somente após aprovação e verificações. Não incluir alterações alheias. Nunca mover tag publicada. Push somente se autorizado. Registrar commit e tag no checkpoint de distribuição.
- Manter versões anteriores no Git; snapshot documental sanitizado no vault autorizado `D:\CWFD\Obsidian\CFWD Obisidian` em `NeexusSkill/Master-Prompts/releases/<versão>/` sem sobrescrever. Atualização dos consumidores via proposta de migração e pin de versão; sem atualização silenciosa.
- Rollback: selecionar versão anterior validada e criar nova revisão de adoção; não destruir histórico nem dados.
