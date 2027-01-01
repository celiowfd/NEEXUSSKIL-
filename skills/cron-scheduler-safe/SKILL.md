---
name: cron-scheduler-safe
version: 1.0.0
description: Agendamento/cron seguro com idempotência, lock, observabilidade e retry.
---
# Skill: `cron-scheduler-safe`

## Quando usar
- Tarefas recorrentes (sync, limpeza, relatórios, cobrança).

## Inputs
- Frequência, janela, dependências, impacto.

## Regras / Passos
1. Job idempotente; lock para evitar execução dupla.
2. Timeout e retry com backoff.
3. Log por execução (jobId, duração, status).
4. Alertar falha/atraso.
5. Não depender de cron do request path em H1.

## Checklist
- [ ] Sem duplicidade.
- [ ] Reexecutável.
- [ ] Observável.

## Saída esperada
- Agendamento confiável e seguro.

## Limites
- Depende de scheduler/worker da plataforma.