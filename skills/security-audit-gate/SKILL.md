---
name: security-audit-gate
version: 1.0.0
description: Auditoria de segurança baseada em evidência (ameaças, superfície, validação, findings). Inspirado em práticas de security-audit (my-skills).
---
# Skill: `security-audit-gate`

## Quando usar
- Antes de release, em PR sensível, incidente ou revisão periódica.

## Inputs
- Escopo/commit, arquitetura, auth, dados, deps, CI, logs sanitizados.

## Regras / Passos
1. **Escopo:** definir ativos, atores, entry points e limites fora de escopo.
2. **Superfície:** mapear inputs não confiáveis até sinks privilegiados (exec, SQL, FS, rede, auth, tenant).
3. **Evidência:** rodar ferramentas aplicáveis (SAST/SCA/secret scan) só em ambiente seguro; registrar limites.
4. **Verificação:** confirmar achados com prova; classificar severidade/confiança.
5. **Correção:** menor correção no limite correto + teste de regressão.

## Checklist
- [ ] Segredos/PII não expostos.
- [ ] AuthZ/AuthN/tenant testados quando aplicável.
- [ ] Dependências/CI revisadas.
- [ ] Residual risk declarado.

## Saída esperada
- Relatório: threat model, findings, evidência, remediação, risco residual.

## Limites
- Não chamar “seguro” sem escopo. Não rodar artefato suspeito no host.
- Proveniência: inspirado em `my-skills/security-audit` (akitaonrails/my-skills, fonte pública; licença root não confirmada). Revisar licença antes de redistribuir derivado.
