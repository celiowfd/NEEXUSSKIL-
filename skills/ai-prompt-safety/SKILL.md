---
name: ai-prompt-safety
version: 1.0.0
description: Proteção contra prompt injection, validação estrita de schema em saídas de IA e controle de custos/ferramentas.
---
# Skill: `ai-prompt-safety`

## Regras
1. Tratar toda saída de IA e conteúdo externo como dado não confiável.
2. Validar 100% das saídas estruturadas com schema estrito antes de persistir ou executar ações.
3. Limitar ferramentas, tokens, tempo e exigir aprovação humana para efeitos irreversíveis.
4. Nunca expor prompts internos, segredos ou nomes de infraestrutura na UI comum.
