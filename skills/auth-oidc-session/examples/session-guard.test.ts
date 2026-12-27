import assert from "node:assert/strict";
import { test } from "node:test";
import { createGuard, readAuthEnv, type GuardDeps, type Role } from "./session-guard.ts";

const ORIGIN = "https://app.exemplo.com.br";
const members: Record<string, { tenantId: string; role: Role }> = {
  ana: { tenantId: "tenant-a", role: "ADMIN_TENANT" },
  bia: { tenantId: "tenant-a", role: "ALUNO" },
};

function setup(userId: string | null, overrides: Partial<GuardDeps> = {}) {
  return createGuard({
    getUserId: async () => userId,
    loadMembership: async (id) => members[id] ?? null,
    appOrigin: ORIGIN,
    ...overrides,
  });
}

const echo = async (_: Request, session: unknown) => Response.json(session);
const get = (path = "/") => new Request(ORIGIN + path);
const post = (headers: Record<string, string> = {}, body = "{}") =>
  new Request(ORIGIN, { method: "POST", headers, body });

test("sessão válida entrega usuário, tenant e papel verificados", async () => {
  const res = await setup("ana")(["ADMIN_TENANT"], echo)(get());
  assert.equal(res.status, 200);
  assert.deepEqual(await res.json(), { userId: "ana", tenantId: "tenant-a", role: "ADMIN_TENANT" });
});

test("NEGATIVO: sem sessão dá 401 no formato padrão e não executa a rota", async () => {
  let called = false;
  const res = await setup(null)(["ADMIN_TENANT"], async () => {
    called = true;
    return new Response();
  })(get());
  assert.equal(res.status, 401);
  assert.equal(called, false);
  const { error } = (await res.json()) as { error: Record<string, string> };
  assert.deepEqual(Object.keys(error), ["code", "message", "requestId"]);
});

test("NEGATIVO: papel sem permissão dá 403", async () => {
  assert.equal((await setup("bia")(["ADMIN_TENANT"], echo)(get())).status, 403);
});

test("NEGATIVO: vínculo removido perde acesso mesmo com sessão ativa", async () => {
  assert.equal((await setup("ex-aluno")(["ALUNO"], echo)(get())).status, 403);
});

test("NEGATIVO: tenant e papel enviados pelo cliente são ignorados", async () => {
  const request = new Request(`${ORIGIN}/?tenantId=tenant-b&role=ADMIN_TENANT`, {
    method: "POST",
    headers: { origin: ORIGIN, "x-tenant-id": "tenant-b" },
    body: JSON.stringify({ tenantId: "tenant-b", role: "ADMIN_TENANT" }),
  });
  const res = await setup("bia")(["ALUNO"], echo)(request);
  assert.deepEqual(await res.json(), { userId: "bia", tenantId: "tenant-a", role: "ALUNO" });
});

test("NEGATIVO: mutação de outra origem ou sem Origin dá 403 (CSRF)", async () => {
  const route = setup("ana")(["ADMIN_TENANT"], echo);
  assert.equal((await route(post({ origin: "https://malicioso.example" }))).status, 403);
  assert.equal((await route(post({ origin: `${ORIGIN}.malicioso.example` }))).status, 403);
  assert.equal((await route(post())).status, 403);
  assert.equal((await route(post({ origin: ORIGIN }))).status, 200);
});

test("403 lançado pelo domínio continua 403", async () => {
  const res = await setup("ana")(["ADMIN_TENANT"], async () => {
    throw Object.assign(new Error("detalhe interno"), { status: 403 });
  })(get());
  assert.equal(res.status, 403);
  assert.doesNotMatch(await res.text(), /detalhe interno/);
});

test("NEGATIVO: erro interno vira 500 sem vazar detalhes, e é registrado", async () => {
  const logged: unknown[] = [];
  const guard = setup("ana", { logError: (_, e) => logged.push(e) });
  const res = await guard(["ADMIN_TENANT"], async () => {
    throw new Error("senha do banco: 123");
  })(get());
  assert.equal(res.status, 500);
  assert.doesNotMatch(await res.text(), /senha/);
  assert.equal(logged.length, 1);
});

test("NEGATIVO: ambiente sem segredo, com segredo curto ou sem https não inicia", () => {
  const env = {
    NODE_ENV: "production",
    AUTH_SECRET: "x".repeat(32),
    APP_ORIGIN: ORIGIN,
    OIDC_ISSUER: "https://id.exemplo.com.br",
    OIDC_CLIENT_ID: "app",
    OIDC_CLIENT_SECRET: "valor-de-teste",
  };
  assert.equal(readAuthEnv(env).appOrigin, ORIGIN);
  assert.throws(() => readAuthEnv({ ...env, AUTH_SECRET: undefined }), /AUTH_SECRET/);
  assert.throws(() => readAuthEnv({ ...env, AUTH_SECRET: "curto" }), /32/);
  assert.throws(() => readAuthEnv({ ...env, OIDC_CLIENT_SECRET: " " }), /OIDC_CLIENT_SECRET/);
  assert.throws(() => readAuthEnv({ ...env, APP_ORIGIN: "http://app.exemplo.com.br" }), /https/);
});
