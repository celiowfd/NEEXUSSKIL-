---
name: skill-authoring-neexus
version: 1.0.0
description: Cria ou normaliza skills no padrão Neexus com frontmatter, checklist, limites e registro.
---
# Skill: `skill-authoring-neexus`

## Quando usar
- Ao criar nova skill ou adaptar skill OSS para o Neexus.

## Inputs
- Objetivo da skill, fonte (se houver), template Neexus, registry.

## Regras / Passos
1. Definir `name` (slug), `version`, `description` clara.
2. Escrever seções: Quando usar, Inputs, Regras/Passos, Checklist, Saída esperada, Limites.
3. Marcar especialização opcional quando não for núcleo Neexus.
4. Registrar em `16-skills-registry.md` e atualizar checksums.
5. Validar com `node scripts/validate-registry.mjs --write`.

## Checklist
- [ ] Frontmatter válido.
- [ ] Sem segredo/PII.
- [ ] Proveniência/licença se derivado OSS.
- [ ] Registry + checksums atualizados.

## Saída esperada
- Skill pronta para uso no catálogo Neexus.

## Limites
- Não copiar prompt sem auditoria/licença. Não publicar sem validação.
