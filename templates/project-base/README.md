# Template Base de Projeto (Neexus)

Estrutura mínima para iniciar app web/dashboard com governança.

```text
app/
  (dashboard)/
  api/v1/
components/
lib/
  auth/
  db/
  security/
  validators/
tests/
docs/engineering/
```

## Primeiros arquivos
- `docs/engineering/00-index.md`
- `docs/engineering/01-prd.md`
- `docs/engineering/15-project-state.md`
- `docs/engineering/20-risk-register.md`
- `.env.example` (sem segredos reais)

## Primeiro gate
- `npm.cmd run typecheck`
- `npm.cmd run lint`
- `npm.cmd run test`
- `npm.cmd run build`
