---
name: analytics-instrumentation
version: 1.0.0
description: Instrumentação de analytics/eventos com privacidade, schema e governança.
---
# Skill: `analytics-instrumentation`

## Quando usar
- Medir funil, uso de features, conversão.

## Inputs
- KPIs, eventos, propriedades, consentimento.

## Regras / Passos
1. Definir taxonomia de eventos (nome, quando, props).
2. Não coletar PII desnecessária; respeitar consentimento.
3. Versionar schema de evento.
4. Validar no client/server conforme risco.
5. Documentar dashboards e dono.

## Checklist
- [ ] Sem PII sem base.
- [ ] Eventos nomeados consistentemente.
- [ ] Plano de teste.

## Saída esperada
- Analytics confiável e minimizado.

## Limites
- Requer política de privacidade/consentimento.