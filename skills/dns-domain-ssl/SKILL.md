---
name: dns-domain-ssl
version: 1.0.0
description: Configuração de DNS, domínio e TLS/SSL com verificação e rollback seguro.
---
# Skill: `dns-domain-ssl`

## Quando usar
- Publicar domínio, migrar DNS, configurar HTTPS.

## Inputs
- Domínio, provedor DNS, alvo (host/CDN), registros atuais.

## Regras / Passos
1. Inventariar registros existentes antes de mudar.
2. Configurar A/AAAA/CNAME/TXT/MX conforme necessidade.
3. Habilitar TLS, HSTS após validação.
4. Validar propagação e certificado.
5. Plano de rollback (TTL baixo antes da mudança).

## Checklist
- [ ] Sem downtime evitável.
- [ ] HTTPS ativo.
- [ ] Registros mínimos.

## Saída esperada
- Domínio/DNS/TLS configurados com evidência.

## Limites
- Propagação depende de DNS/TTL.