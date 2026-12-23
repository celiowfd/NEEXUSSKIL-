---
name: agent-orchestration-swarm
version: 1.0.0
description: Orquestração Planner -> Executor -> Evaluator com tarefas independentes em paralelo e sem escrita concorrente.
---
# Skill: `agent-orchestration-swarm`

## Regras
1. Separar claramente papéis: Planner, Executor e Evaluator.
2. Tarefas independentes podem rodar em paralelo apenas sem escrita concorrente no mesmo arquivo.
3. Máximo de 5 tentativas por tarefa; parar após 2 falhas equivalentes e registrar diagnóstico.
