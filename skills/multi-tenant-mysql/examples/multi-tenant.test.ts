// Sem configuração: roda em SQLite em memória (Node >= 22.18, sem instalar nada).
// Com TEST_MYSQL_URL: roda os mesmos testes em MySQL/MariaDB (exige mysql2).
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { after, before, beforeEach, test } from "node:test";
import { StudentsRepository, type Db } from "./students-repository.ts";
import { assertTenantScope, ForbiddenError, type TenantSession } from "./tenant-scope.ts";

const statements = readFileSync(new URL("./schema.sql", import.meta.url), "utf8")
  .replace(/--.*$/gm, "")
  .split(";")
  .map((s) => s.trim())
  .filter(Boolean);

const sessionA: TenantSession = { userId: "u-a", tenantId: "tenant-a", role: "ADMIN_TENANT" };
const sessionB: TenantSession = { userId: "u-b", tenantId: "tenant-b", role: "ADMIN_TENANT" };

async function openDb(): Promise<{ db: Db; close: () => Promise<void> }> {
  const url = process.env.TEST_MYSQL_URL;
  if (url) {
    // Os testes apagam tabelas: só aceita um banco com nome de teste.
    if (!new URL(url).pathname.endsWith("_test")) {
      throw new Error("TEST_MYSQL_URL deve apontar para um banco terminado em _test.");
    }
    const mysql = await import("mysql2/promise");
    const { mysqlDb } = await import("./mysql-db.ts");
    const pool = mysql.createPool(url);
    await pool.query("DROP TABLE IF EXISTS students, nuclei, tenants");
    return { db: mysqlDb(pool), close: () => pool.end() };
  }
  const { DatabaseSync } = await import("node:sqlite");
  const sqlite = new DatabaseSync(":memory:");
  return {
    db: {
      all: async <T>(sql: string, params: readonly string[]) =>
        sqlite.prepare(sql).all(...params) as T[],
      run: async (sql, params) => ({
        affected: Number(sqlite.prepare(sql).run(...params).changes),
      }),
    },
    close: async () => sqlite.close(),
  };
}

let db: Db;
let close: () => Promise<void>;
let students: StudentsRepository;

before(async () => {
  ({ db, close } = await openDb());
  for (const sql of statements) await db.run(sql, []);
  students = new StudentsRepository(db);
});

after(() => close?.());

beforeEach(async () => {
  for (const table of ["students", "nuclei", "tenants"]) await db.run(`DELETE FROM ${table}`, []);
  for (const t of ["a", "b"]) {
    await db.run("INSERT INTO tenants (id, name) VALUES (?, ?)", [`tenant-${t}`, `Grupo ${t}`]);
    await db.run("INSERT INTO nuclei (tenant_id, id, name) VALUES (?, ?, ?)", [
      `tenant-${t}`,
      `nucleo-${t}`,
      "Centro",
    ]);
    await db.run("INSERT INTO students (tenant_id, id, nucleus_id, name) VALUES (?, ?, ?, ?)", [
      `tenant-${t}`,
      `aluno-${t}`,
      `nucleo-${t}`,
      `Aluno ${t}`,
    ]);
  }
});

const isForbidden = (e: unknown) => e instanceof ForbiddenError && e.status === 403;

test("lista só os alunos do próprio tenant", async () => {
  const rows = await students.list(sessionA);
  assert.deepEqual(rows.map((r) => r.id), ["aluno-a"]);
});

test("lê, renomeia e remove no próprio tenant", async () => {
  await students.rename(sessionA, "aluno-a", "Novo nome");
  assert.equal((await students.getById(sessionA, "aluno-a")).name, "Novo nome");
  await students.remove(sessionA, "aluno-a");
  assert.equal((await students.list(sessionA)).length, 0);
});

test("NEGATIVO: ler, alterar ou remover aluno de outro tenant dá 403 e não muda nada", async () => {
  await assert.rejects(students.getById(sessionA, "aluno-b"), isForbidden);
  await assert.rejects(students.rename(sessionA, "aluno-b", "Invadido"), isForbidden);
  await assert.rejects(students.remove(sessionA, "aluno-b"), isForbidden);
  assert.equal((await students.getById(sessionB, "aluno-b")).name, "Aluno b");
});

test("NEGATIVO: ID igual em dois tenants só altera o do próprio tenant", async () => {
  await students.create(sessionB, { id: "aluno-a", nucleusId: "nucleo-b", name: "Homônimo" });
  await students.rename(sessionA, "aluno-a", "Alterado");
  assert.equal((await students.getById(sessionB, "aluno-a")).name, "Homônimo");
  await students.remove(sessionA, "aluno-a");
  assert.equal((await students.getById(sessionB, "aluno-a")).name, "Homônimo");
});

test("NEGATIVO: inexistente e de outro tenant são indistinguíveis", async () => {
  const errorFor = (id: string) => students.getById(sessionA, id).catch((e) => String(e));
  assert.equal(await errorFor("nao-existe"), await errorFor("aluno-b"));
});

test("NEGATIVO: o banco recusa vincular aluno a núcleo de outro tenant", async () => {
  await assert.rejects(
    students.create(sessionA, { id: "novo", nucleusId: "nucleo-b", name: "X" }),
    /foreign key/i,
  );
});

test("NEGATIVO: injeção de SQL no ID é tratada como valor", async () => {
  await assert.rejects(students.getById(sessionA, "' OR '1'='1"), isForbidden);
});

test("limite é restringido a 1..100", async () => {
  for (let i = 0; i < 101; i++) {
    await students.create(sessionA, { id: `s-${i}`, nucleusId: "nucleo-a", name: `S ${i}` });
  }
  assert.equal((await students.list(sessionA, 9999)).length, 100);
  assert.equal((await students.list(sessionA, -5)).length, 1);
});

test("assertTenantScope falha fechado quando falta tenant", () => {
  assert.throws(() => assertTenantScope({ ...sessionA, tenantId: "" }, ""), isForbidden);
  assert.throws(() => assertTenantScope(sessionA, undefined), isForbidden);
  assert.doesNotThrow(() => assertTenantScope(sessionA, "tenant-a"));
});
