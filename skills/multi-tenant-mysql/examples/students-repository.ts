import { assertTenantScope, type TenantSession } from "./tenant-scope.ts";

/** Porta mínima de banco. A implementação com mysql2 está em mysql-db.ts. */
export interface Db {
  all<T>(sql: string, params: readonly string[]): Promise<T[]>;
  run(sql: string, params: readonly string[]): Promise<{ affected: number }>;
}

export type Student = { tenant_id: string; id: string; nucleus_id: string; name: string };

const MAX_LIMIT = 100;

/**
 * Todo método recebe a sessão, nunca um tenantId solto: assim nenhum chamador
 * consegue passar por engano o tenant que veio do corpo ou da URL.
 */
export class StudentsRepository {
  readonly #db: Db;

  constructor(db: Db) {
    this.#db = db;
  }

  async list(session: TenantSession, limit = 50): Promise<Student[]> {
    assertTenantScope(session, session.tenantId);
    // LIMIT entra como inteiro já validado: o MySQL 8 pode recusar "LIMIT ?" em execute().
    const safeLimit = Number.isInteger(limit) ? Math.min(Math.max(limit, 1), MAX_LIMIT) : 50;
    return this.#db.all<Student>(
      `SELECT tenant_id, id, nucleus_id, name FROM students
        WHERE tenant_id = ? ORDER BY name, id LIMIT ${safeLimit}`,
      [session.tenantId],
    );
  }

  async getById(session: TenantSession, id: string): Promise<Student> {
    const [row] = await this.#db.all<Student>(
      "SELECT tenant_id, id, nucleus_id, name FROM students WHERE tenant_id = ? AND id = ?",
      [session.tenantId, id],
    );
    // Inexistente e "de outro tenant" dão o mesmo 403, para não permitir enumerar IDs.
    assertTenantScope(session, row?.tenant_id);
    return row!;
  }

  async create(
    session: TenantSession,
    input: { id: string; nucleusId: string; name: string },
  ): Promise<void> {
    assertTenantScope(session, session.tenantId);
    await this.#db.run(
      "INSERT INTO students (tenant_id, id, nucleus_id, name) VALUES (?, ?, ?, ?)",
      [session.tenantId, input.id, input.nucleusId, input.name],
    );
  }

  async rename(session: TenantSession, id: string, name: string): Promise<void> {
    await this.getById(session, id);
    // O filtro se repete na escrita: a leitura anterior não protege o UPDATE.
    await this.#db.run("UPDATE students SET name = ? WHERE tenant_id = ? AND id = ?", [
      name,
      session.tenantId,
      id,
    ]);
  }

  async remove(session: TenantSession, id: string): Promise<void> {
    await this.getById(session, id);
    await this.#db.run("DELETE FROM students WHERE tenant_id = ? AND id = ?", [
      session.tenantId,
      id,
    ]);
  }
}
