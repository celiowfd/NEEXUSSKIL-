# MOD-001 — Especificação de Migrations F03 (proposta, não executada)

- **Status:** DRAFT (não executar sem revisão/aprovação)
- **DB alvo:** MySQL/MariaDB (Hostinger H1) — confirmar versão/charset/collation no ambiente
- **Convenção:** IDs CHAR(26) (ULID) ou CHAR(36) (UUID); timestamps UTC; `utf8mb4`.

## Migration 001 — base identidade/tenant
```sql
-- UP
CREATE TABLE tenants (
  id CHAR(26) PRIMARY KEY,
  name VARCHAR(120) NOT NULL,
  slug VARCHAR(80) NOT NULL,
  status VARCHAR(20) NOT NULL DEFAULT 'active',
  created_at DATETIME(3) NOT NULL,
  updated_at DATETIME(3) NOT NULL,
  UNIQUE KEY uk_tenants_slug (slug)
);

CREATE TABLE users (
  id CHAR(26) PRIMARY KEY,
  email VARCHAR(190) NOT NULL,
  name VARCHAR(120) NULL,
  status VARCHAR(20) NOT NULL DEFAULT 'active',
  created_at DATETIME(3) NOT NULL,
  updated_at DATETIME(3) NOT NULL,
  UNIQUE KEY uk_users_email (email)
);

CREATE TABLE tenant_memberships (
  id CHAR(26) PRIMARY KEY,
  tenant_id CHAR(26) NOT NULL,
  user_id CHAR(26) NOT NULL,
  role VARCHAR(30) NOT NULL,
  status VARCHAR(20) NOT NULL DEFAULT 'active',
  created_at DATETIME(3) NOT NULL,
  UNIQUE KEY uk_membership_tenant_user (tenant_id, user_id),
  KEY idx_membership_user (user_id),
  KEY idx_membership_tenant_role (tenant_id, role),
  CONSTRAINT fk_membership_tenant FOREIGN KEY (tenant_id) REFERENCES tenants(id),
  CONSTRAINT fk_membership_user FOREIGN KEY (user_id) REFERENCES users(id)
);

-- DOWN (ordem inversa)
-- DROP TABLE tenant_memberships;
-- DROP TABLE users;
-- DROP TABLE tenants;
```

## Migration 002 — núcleos + auditoria
```sql
-- UP
CREATE TABLE nuclei (
  id CHAR(26) PRIMARY KEY,
  tenant_id CHAR(26) NOT NULL,
  name VARCHAR(120) NOT NULL,
  city VARCHAR(120) NOT NULL,
  status VARCHAR(20) NOT NULL DEFAULT 'active',
  created_at DATETIME(3) NOT NULL,
  updated_at DATETIME(3) NOT NULL,
  KEY idx_nuclei_tenant_name (tenant_id, name),
  CONSTRAINT fk_nuclei_tenant FOREIGN KEY (tenant_id) REFERENCES tenants(id)
);

CREATE TABLE audit_logs (
  id CHAR(26) PRIMARY KEY,
  tenant_id CHAR(26) NULL,
  actor_user_id CHAR(26) NULL,
  action VARCHAR(80) NOT NULL,
  entity VARCHAR(80) NOT NULL,
  entity_id CHAR(26) NULL,
  metadata_json JSON NULL,
  ip_hash CHAR(64) NULL,
  created_at DATETIME(3) NOT NULL,
  KEY idx_audit_tenant_created (tenant_id, created_at),
  KEY idx_audit_entity (entity, entity_id),
  CONSTRAINT fk_audit_tenant FOREIGN KEY (tenant_id) REFERENCES tenants(id),
  CONSTRAINT fk_audit_actor FOREIGN KEY (actor_user_id) REFERENCES users(id)
);

-- DOWN
-- DROP TABLE audit_logs;
-- DROP TABLE nuclei;
```

## Notas
- Tabelas Auth.js (accounts/sessions/verification_tokens) devem seguir o schema do adapter escolhido; mapear `user_id` para `users.id`.
- Adicionar constraints/checks de role/status conforme política final.
- Não aplicar em produção sem backup/restore testado e aprovação.