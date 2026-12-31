---
name: error-boundary-ux
version: 1.0.0
description: Fallbacks de erro no frontend (error boundaries, estados, retry, observabilidade).
---
# Skill: `error-boundary-ux`

## Quando usar
- Falhas de render/data fetching em UI React/Next.js.

## Inputs
- Fluxos críticos, tipos de erro, UX de recuperação.

## Regras / Passos
1. Error boundary por área crítica (não só global).
2. Fallback claro com ação (tentar novamente/voltar/suporte).
3. Logar erro com contexto seguro (sem PII/segredo).
4. Não engolir erro silenciosamente.
5. Testar falha simulada.

## Checklist
- [ ] Sem tela branca.
- [ ] Retry seguro.
- [ ] Mensagem humana.
- [ ] Erro observável.

## Saída esperada
- UI resiliente a falhas com recuperação.

## Limites
- Não substituir correção de bug por fallback.