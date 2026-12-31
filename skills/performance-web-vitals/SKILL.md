---
name: performance-web-vitals
version: 1.0.0
description: Medição e melhoria de Web Vitals (LCP/INP/CLS) com orçamento de performance.
---
# Skill: `performance-web-vitals`

## Quando usar
- Páginas lentas, regressão de UX/performance, antes de release.

## Inputs
- Páginas-chave, métricas atuais, ambiente de teste.

## Regras / Passos
1. Medir LCP/INP/CLS (lab + field quando disponível).
2. Definir orçamento (bundle, imagens, requests, tempo).
3. Otimizar causas: imagens, JS, render blocking, cache, fontes.
4. Revalidar após mudança; evitar regressão.

## Checklist
- [ ] Métricas antes/depois.
- [ ] Sem otimização cega.
- [ ] Mobile considerado.
- [ ] Cache/headers coerentes.

## Saída esperada
- Relatório de métricas e melhorias com evidência.

## Limites
- Resultados variam por ambiente/dispositivo.