---
name: agent-orchestration-swarm
version: 1.0.0
description: Orquestração Planner -> Executor -> Evaluator com tarefas independentes em paralelo e sem escrita concorrente.
---
# Skill: `agent-orchestration-swarm`

## Quando usar
- Decompor trabalho complexo em tarefas paralelas com papéis claros.

## Inputs
- Objetivo, restrições, arquivos/escopo, critérios de aceite.

## Passos
1. Separar papéis: Planner (plano), Executor (implementa) e Evaluator (verifica).
2. Paralelizar apenas tarefas independentes e sem escrita concorrente no mesmo arquivo.
3. Máximo de 5 tentativas por tarefa; parar após 2 falhas equivalentes e registrar diagnóstico.

## Checklist
- [ ] Escopo e dono de cada tarefa definidos.
- [ ] Sem conflitos de escrita.
- [ ] Evidência de verificação registrada.

## Saída esperada
- Plano, mudanças por tarefa, validação e riscos.

## Limites
- Não delegar aprovação humana. Não mascarar falhas repetidas.
