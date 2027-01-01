---
name: api-versioning-deprecation
version: 1.0.0
description: Versionamento e depreciação de API com compatibilidade e comunicação.
---
# Skill: `api-versioning-deprecation`

## Quando usar
- Evoluir API sem quebrar consumidores.

## Inputs
- Consumidores, contrato atual, mudança proposta.

## Regras / Passos
1. Versionar contrato (`/v1`).
2. Preferir expand/contract.
3. Marcar depreciação com prazo e alternativa.
4. Monitorar uso de versão antiga.
5. Remover só após migração/evidência.

## Checklist
- [ ] Changelog de API.
- [ ] Compatibilidade testada.
- [ ] Comunicação registrada.

## Saída esperada
- Evolução de API sem quebra surpresa.

## Limites
- Consumidores externos exigem janela maior.