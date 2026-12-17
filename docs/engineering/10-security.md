# 10-security — Segurança Integrada (Akita Way + OWASP + LGPD)

## Cinco Portas (Akita Way)
1. **Isolamento de Dados:** `tenant_id` obrigatório em toda query; testes negativos anti-IDOR/BOLA.
2. **Autorização no Servidor:** RBAC verificado no backend em 100% das rotas; nunca confiar apenas na UI.
3. **Anti-IDOR/BOLA:** Validação de posse (`tenant_id` e vínculo `guardian_id` no Portal dos Responsáveis).
4. **Segredos Protegidos:** Zero segredos em Git, bundle `NEXT_PUBLIC_*`, logs ou Obsidian.
5. **Entrada/Saída Segura:** Validação estrita de schema (Zod), queries parametrizadas, escape contextual e headers CSP/CORS restritos.

## LGPD
- Minimização de dados de menores; registro de consentimento do responsável; trilha de auditoria sanitizada.
