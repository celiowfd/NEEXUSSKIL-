---
name: code-review-akita
version: 1.0.0
description: Revisão de código orientada a segurança (5 Portas Akita Way), Clean Code, SOLID e prevenção de regressões.
---
# Skill: `code-review-akita`

## Checklist de Revisão
1. **Isolamento & Auth:** Toda rota/query valida sessão e `tenant_id` no servidor (zero confiança no cliente).
2. **Qualidade:** Sem lógica duplicada, funções pequenas, tratamento explícito de erros sem engolir exceções.
3. **Segredos:** Zero tokens, senhas ou PII em código, logs ou arquivos versionados.
4. **Testes:** Alteração de regra de negócio exige teste unitário/negativo correspondente.
