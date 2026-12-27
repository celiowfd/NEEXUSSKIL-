-- SQL portável: roda igual em MySQL 8, MariaDB e SQLite (usado nos testes locais).
CREATE TABLE tenants (
  id   CHAR(26)     NOT NULL PRIMARY KEY,
  name VARCHAR(120) NOT NULL
);

CREATE TABLE nuclei (
  tenant_id CHAR(26)     NOT NULL,
  id        CHAR(26)     NOT NULL,
  name      VARCHAR(120) NOT NULL,
  -- tenant_id vem primeiro: a própria chave já serve de índice por tenant.
  PRIMARY KEY (tenant_id, id),
  FOREIGN KEY (tenant_id) REFERENCES tenants (id)
);

CREATE TABLE students (
  tenant_id  CHAR(26)     NOT NULL,
  id         CHAR(26)     NOT NULL,
  nucleus_id CHAR(26)     NOT NULL,
  name       VARCHAR(120) NOT NULL,
  PRIMARY KEY (tenant_id, id),
  -- FK composta: o banco recusa um aluno do tenant A em um núcleo do tenant B,
  -- mesmo que a aplicação tenha um bug.
  FOREIGN KEY (tenant_id, nucleus_id) REFERENCES nuclei (tenant_id, id)
);

CREATE INDEX idx_students_tenant_name ON students (tenant_id, name);
