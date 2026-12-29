---
name: multi-tenant-mysql
version: 1.1.0
description: Padrão obrigatório de isolamento multi-tenant para MySQL/MariaDB sem RLS nativo (Akita Way). Use ao criar ou revisar tabela, query, repositório ou endpoint que leia ou grave dados de um tenant.
---
# Skill: `multi-tenant-mysql`

O MySQL não tem RLS: se uma única query esquecer o `tenant_id`, um cliente vê os dados de outro. A proteção vem de três camadas: sessão, query e chave estrangeira.

## Quando usar
- Criar/revisar tabela, query, repositório ou endpoint multi-tenant em MySQL/MariaDB.

## Inputs
- Schema, sessão autenticada, repositórios/queries, testes.

## Regras
1. Toda tabela de domínio possui `tenant_id` indexado.
2. `tenant_id` é sempre extraído da sessão autenticada no servidor, nunca confiado do payload do cliente.
3. Todo repositório exige `assertTenantScope(session, resourceTenantId)` e queries parametrizadas.
4. Todo endpoint multi-tenant deve ter teste negativo cross-tenant (`403 Forbidden`).

## Passo a passo para uma tabela nova
1. **Schema:** `PRIMARY KEY (tenant_id, id)` e chaves estrangeiras compostas com `tenant_id`. Modelo: [schema.sql](examples/schema.sql).
2. **Repositório:** cada método recebe a `session` inteira, não um `tenantId` solto. Modelo: [students-repository.ts](examples/students-repository.ts).
3. **Guarda:** use [tenant-scope.ts](examples/tenant-scope.ts); ela nega o acesso também quando o tenant está ausente.
4. **Teste negativo:** copie os casos `NEGATIVO` de [multi-tenant.test.ts](examples/multi-tenant.test.ts) e troque a entidade.

## Exemplo

```ts
// ERRADO: o tenant vem do cliente e a query busca só pelo ID.
const { tenantId } = await request.json();
await pool.execute("SELECT * FROM students WHERE id = ?", [id]);

// CERTO: o tenant vem da sessão e participa do WHERE.
const [rows] = await pool.execute(
  "SELECT tenant_id, id, name FROM students WHERE tenant_id = ? AND id = ?",
  [session.tenantId, id],
);
assertTenantScope(session, rows[0]?.tenant_id); // lança 403
```

ID inexistente e ID de outro tenant devolvem o mesmo 403. Se um desse 404 e o outro 403, seria possível descobrir quais IDs existem.

## Comandos

```sh
# Testes em SQLite em memória; não precisa instalar nada (Node >= 22.18)
node --test skills/multi-tenant-mysql/examples/multi-tenant.test.ts
```

```powershell
# Os mesmos testes no MySQL/MariaDB. O banco precisa terminar em _test: as tabelas são recriadas.
npm.cmd install --no-save mysql2
$env:TEST_MYSQL_URL = "mysql://usuario:senha@127.0.0.1:3306/app_test"
node --test skills/multi-tenant-mysql/examples/multi-tenant.test.ts
```

```sql
-- Auditoria: tabelas sem nenhum índice que comece por tenant_id
SELECT t.table_name
FROM information_schema.tables t
LEFT JOIN information_schema.statistics s
  ON s.table_schema = t.table_schema AND s.table_name = t.table_name
 AND s.column_name = 'tenant_id' AND s.seq_in_index = 1
WHERE t.table_schema = DATABASE() AND t.table_type = 'BASE TABLE'
  AND t.table_name <> 'tenants' AND s.index_name IS NULL;
```

O SQLite serve para o ciclo rápido. Antes de um gate, rode no mesmo SGBD da produção.

## Erros comuns

| Erro | Correção |
|---|---|
| Validar o tenant na leitura e fazer `UPDATE ... WHERE id = ?` | Repetir `tenant_id = ?` em todo `UPDATE` e `DELETE` |
| Filtrar só a tabela principal em um `JOIN` | Juntar por `tenant_id` também: `ON n.tenant_id = s.tenant_id AND n.id = s.nucleus_id` |
| Chave estrangeira só por `id` | FK composta `(tenant_id, nucleus_id)` |
| `LIMIT ?` com `execute()` falhando no MySQL 8 | Validar o inteiro, limitar a 100 e só então interpolar |
| Cache ou job sem tenant na chave | Incluir `tenantId` na chave de cache e no payload do job |
| Índice único global, como `UNIQUE (email)` | `UNIQUE (tenant_id, email)`, salvo se a unicidade for mesmo global |

## Pronto quando
- [ ] A consulta de auditoria não lista tabelas de domínio.
- [ ] Leitura, alteração e remoção cross-tenant têm teste negativo com `403`.
- [ ] Os testes passaram no MySQL/MariaDB, não só no SQLite.
- [ ] Nenhum `tenantId` é lido de corpo, query string ou cabeçalho.

## Saída esperada
- Schema/indexação por tenant, guardas de escopo e testes negativos cross-tenant.

## Limites
- Especialização opcional; N/A para Neexus (sem DB).

Skills relacionadas: [auth-oidc-session](../auth-oidc-session/SKILL.md) (origem da sessão) e [db-migration-backup](../db-migration-backup/SKILL.md) (migração de tabelas existentes).
