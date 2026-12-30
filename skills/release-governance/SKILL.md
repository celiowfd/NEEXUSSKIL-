---
name: release-governance
version: 1.0.0
description: Governança de release (versão, changelog, checksums, gates, aprovação e verificação). Inspirado em práticas de release (my-skills).
---
# Skill: `release-governance`

## Quando usar
- Ao cortar/publicar release ou preparar pacote de agentes/skills.

## Inputs
- Diff desde última tag, versão alvo, CI/gates, changelog, checksums.

## Regras / Passos
1. **Pré-condição:** release explícita e aprovada; working tree entendido.
2. **Versão:** classificar mudanças (patch/minor/major) e reconciliar com pedido.
3. **Gates:** CI verde no SHA exato ou gate local completo com evidência.
4. **Pacote:** atualizar versão/changelog/checksums; revisar diff.
5. **Publicação:** tag/artefato só com aprovação humana; nunca reescrever release publicada.
6. **Verificação:** confirmar tag/artefato e registrar evidência.

## Checklist
- [ ] Sem segredos no pacote.
- [ ] Validador/checksums PASS.
- [ ] Changelog coerente.
- [ ] Aprovação humana registrada.

## Saída esperada
- Release pronta/verificada com evidências e versão correta.

## Limites
- Não publicar sem aprovação. Não pular gate vermelho.
- Proveniência: inspirado em `my-skills/release` (akitaonrails/my-skills, fonte pública; licença root não confirmada). Revisar licença antes de redistribuir derivado.
