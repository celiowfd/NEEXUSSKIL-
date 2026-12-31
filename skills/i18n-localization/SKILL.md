---
name: i18n-localization
version: 1.0.0
description: Internacionalização/localização (pt-BR/en), fallback e formatação regional.
---
# Skill: `i18n-localization`

## Quando usar
- UI/textos com múltiplos idiomas ou formatação regional.

## Inputs
- Idiomas suportados, locale padrão, chaves de tradução.

## Regras / Passos
1. Chaves estáveis; sem string hardcoded em UI.
2. Fallback definido (ex.: pt-BR -> en).
3. Formatar data/número/moeda por locale.
4. Revisar pluralização/gênero/expansão de texto.
5. Testar idiomas e layout RTL apenas se suportado.

## Checklist
- [ ] Locale padrão definido.
- [ ] Sem concatenação frágil.
- [ ] Traduções revisadas.

## Saída esperada
- Base i18n consistente e extensível.

## Limites
- Tradução automática requer revisão humana.