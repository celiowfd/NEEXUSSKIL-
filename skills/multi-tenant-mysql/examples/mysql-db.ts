import type { Pool, ResultSetHeader, RowDataPacket } from "mysql2/promise";
import type { Db } from "./students-repository.ts";

/** Adaptador mysql2. execute() usa prepared statements: os valores nunca viram SQL. */
export function mysqlDb(pool: Pool): Db {
  return {
    async all<T>(sql: string, params: readonly string[]) {
      const [rows] = await pool.execute<RowDataPacket[]>(sql, [...params]);
      return rows as T[];
    },
    async run(sql, params) {
      const [result] = await pool.execute<ResultSetHeader>(sql, [...params]);
      return { affected: result.affectedRows };
    },
  };
}
