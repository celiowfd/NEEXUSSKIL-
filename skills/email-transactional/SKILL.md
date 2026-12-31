---
name: email-transactional
version: 1.0.0
description: E-mails transacionais confiáveis (template, entrega, idempotência e observabilidade).
---
# Skill: `email-transactional`

## Quando usar
- Reset de senha, confirmação, notificações transacionais.

## Inputs
- Provedor (SMTP/API), templates, eventos, domínio.

## Regras / Passos
1. Templates versionados; variáveis escapadas.
2. Idempotência por evento/recipient.
3. Retries com backoff; dead-letter para falhas.
4. Configurar SPF/DKIM/DMARC no domínio.
5. Logs de envio sem conteúdo sensível.

## Checklist
- [ ] Sem segredo no repo.
- [ ] Opt-out/legitimidade conforme caso.
- [ ] Bounce/falha observável.

## Saída esperada
- Pipeline de e-mail transacional confiável.

## Limites
- Entrega depende de reputação/domínio/provedor.