---
name: git-worktrees-lanes
version: 1.0.0
description: Fluxo seguro de Git worktrees para trabalho paralelo/isolado, com confirmação antes de mutações destrutivas.
---
# Skill: `git-worktrees-lanes`

## Quando usar
- Tarefas paralelas, experimentos arriscados ou refactors que precisam isolamento.

## Inputs
- Branch/base, objetivo da lane, arquivos/áreas afetadas.

## Regras / Passos
1. **Pre-flight:** `git status --short --branch`, `git worktree list`; confirmar que não está em worktree aninhada.
2. **Lane:** usar caminho previsível (ex.: `.worktrees/<slug>/`) e branch nomeada; registrar propósito.
3. **Confirmação humana:** antes de `git worktree add/remove`, merge/rebase/cherry-pick, prune, delete branch, reset/clean/force.
4. **Isolamento:** evitar escrita concorrente no mesmo arquivo; definir dono por área.
5. **Integração:** revisar diff, rodar gates, só então integrar/limpar.

## Checklist
- [ ] Estado limpo/entendido.
- [ ] Sem comandos destrutivos sem confirmação.
- [ ] Diff e testes revisados antes de merge.
- [ ] Lane removida após integração.

## Saída esperada
- Lane isolada, rastreável e integrada com segurança.

## Limites
- Não apagar trabalho não commitado. Não usar force push sem aprovação explícita.
- Proveniência: inspirado em `my-skills/worktrees` (fonte pública; licença root não confirmada).