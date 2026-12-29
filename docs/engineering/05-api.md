# 05-api — Contratos REST e Convenções (Ubuntu Gestão V1.0)

- **Prefixo:** `/api/v1/...` (Next.js Route Handlers / API Node.js).
- **Autenticação:** OIDC / Auth.js com validação server-side de sessão e extração de `tenant_id` + `role`.
- **Autorização (F03):** todo endpoint tenant-scoped exige sessão válida + membership no tenant + role permitido. Sem sessão => 401; sem permissão/tenant => 403. Proibido aceitar `tenant_id` do cliente como autoridade.
- **Endpoints Core:**
  - `GET/PATCH /api/v1/tenant/theme` (tema `ametista|rubi|onix|safira|ambar`, modo `light|dark`) — **auth requerida (F03)**
  - `GET/POST /api/v1/nuclei`, `GET/POST /api/v1/students`, `GET/POST /api/v1/guardians` — **auth + tenant scope requerida (F03)**
  - `GET/POST /api/v1/classes`, `POST /api/v1/attendances`
  - `GET/POST /api/v1/graduations`
  - `GET/POST /api/v1/invoices`, `POST /api/v1/payments/webhook` (com `idempotency_key`)
- **Erros:** JSON padronizado `{ error: { code, message, requestId } }` sem vazamento de stack trace ou PII.
- **Paginação:** Cursor ou `page`/`limit` com limite máximo (`<= 100`).
