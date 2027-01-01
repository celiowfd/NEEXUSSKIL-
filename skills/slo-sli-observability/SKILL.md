---
name: slo-sli-observability
version: 1.0.0
description: SLO/SLI e observabilidade operacional (latência, erro, disponibilidade, alertas).
---
# Skill: `slo-sli-observability`

## Quando usar
- Definir confiabilidade de serviço e alertas.

## Inputs
- Jornadas críticas, SLO alvo, fontes de métrica.

## Regras / Passos
1. Definir SLIs (latência, erro, disponibilidade).
2. SLOs realistas por serviço/jornada.
3. Alertas acionáveis (sem ruído).
4. Dashboard mínimo: tráfego, erros, latência, saturação.
5. Revisar após incidentes.

## Checklist
- [ ] Métrica mensurável.
- [ ] Dono do alerta.
- [ ] Runbook linkado.

## Saída esperada
- Observabilidade orientada a SLO.

## Limites
- Depende de telemetria disponível.