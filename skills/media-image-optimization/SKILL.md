---
name: media-image-optimization
version: 1.0.0
description: Otimização de imagens/mídia (formatos, dimensões, lazy load, CDN) com qualidade.
---
# Skill: `media-image-optimization`

## Quando usar
- Páginas com imagens pesadas, LCP alto.

## Inputs
- Assets, breakpoints, CDN/storage.

## Regras / Passos
1. Formatos modernos (AVIF/WebP) com fallback.
2. Dimensões responsivas e `srcset`.
3. Lazy load fora da dobra; prioridade no LCP.
4. Cache/CDN e nomes versionados.
5. Preservar acessibilidade (alt).

## Checklist
- [ ] Sem imagem gigante desnecessária.
- [ ] LCP medido.
- [ ] Alt presente.

## Saída esperada
- Mídia otimizada com boa UX.

## Limites
- Qualidade visual precisa validação.