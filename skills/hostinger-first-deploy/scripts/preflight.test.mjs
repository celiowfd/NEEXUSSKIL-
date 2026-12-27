import assert from "node:assert/strict";
import { execFileSync, spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { after, test } from "node:test";
import { fileURLToPath } from "node:url";
import { isReady, preflight } from "./preflight.mjs";

const base = fs.mkdtempSync(path.join(os.tmpdir(), "preflight-"));
after(() => fs.rmSync(base, { recursive: true, force: true }));

const ok = 'node -e "process.exit(0)"';
const validPackage = {
  name: "app",
  engines: { node: "22.x" },
  scripts: { test: ok, typecheck: ok, lint: ok, build: ok, start: ok },
};

let counter = 0;
function project(files = {}, pkg = validPackage) {
  const root = path.join(base, String(counter++));
  const all = { "package.json": JSON.stringify(pkg), "package-lock.json": "{}", ...files };
  for (const [name, content] of Object.entries(all)) {
    fs.mkdirSync(path.dirname(path.join(root, name)), { recursive: true });
    fs.writeFileSync(path.join(root, name), content);
  }
  return root;
}
const options = { nodeVersion: "22.1.0" };
const failed = (root, opts = options) =>
  preflight(root, opts).filter((r) => r.status === "FAIL").map((r) => r.name);

test("projeto válido passa com --run", () => {
  const results = preflight(project(), { ...options, run: true });
  assert.deepEqual(results.filter((r) => r.status !== "PASS"), []);
  assert.equal(isReady(results), true);
});

test("sem --run fica NOT_RUN e nunca é aprovado", () => {
  const results = preflight(project(), options);
  assert.equal(results.filter((r) => r.status === "NOT_RUN").length, 4);
  assert.equal(isReady(results), false);
});

test("NEGATIVO: etapa que falha reprova", () => {
  const scripts = { ...validPackage.scripts, test: 'node -e "process.exit(1)"' };
  const root = project({}, { ...validPackage, scripts });
  assert.deepEqual(failed(root, { ...options, run: true }), ["npm run test"]);
});

test("NEGATIVO: arquivos proibidos são barrados e .env.example é aceito", () => {
  for (const name of [".env", ".env.production", "certs/app.pem", "app.jks", "docs/acervo.zip"]) {
    assert.deepEqual(failed(project({ [name]: "x" })), ["arquivos proibidos"], name);
  }
  assert.deepEqual(failed(project({ ".env.example": "AUTH_SECRET=" })), []);
});

test("NEGATIVO: segredo no código é barrado sem mostrar o valor", () => {
  const token = `ghp_${"a".repeat(36)}`;
  const root = project({ "src/a.ts": `const t = "${token}"` });
  assert.deepEqual(failed(root), ["segredos no código"]);
  assert.doesNotMatch(JSON.stringify(preflight(root, options)), new RegExp(token));
  const publicSecret = ["NEXT", "PUBLIC", "API", "SECRET"].join("_");
  assert.deepEqual(failed(project({ "src/b.ts": publicSecret })), ["segredos no código"]);
});

test("com Git, .env ignorado não reprova, mas .env versionado reprova", () => {
  const root = project({ ".gitignore": ".env\n", ".env": "X=1" });
  const git = (...args) => execFileSync("git", args, { cwd: root, stdio: "ignore" });
  git("init");
  git("add", ".");
  assert.deepEqual(failed(root), []);
  git("add", "-f", ".env");
  assert.deepEqual(failed(root), ["arquivos proibidos"]);
});

test("NEGATIVO: Node fora das versões da Hostinger, `next lint` e lockfile ausente", () => {
  assert.deepEqual(failed(project(), { nodeVersion: "26.13.1" }), ["Node local"]);
  assert.deepEqual(failed(project({}, { ...validPackage, engines: undefined })), ["engines.node"]);
  const scripts = { ...validPackage.scripts, lint: "next lint" };
  assert.deepEqual(failed(project({}, { ...validPackage, scripts })), ["script lint"]);
  const noLock = project();
  fs.rmSync(path.join(noLock, "package-lock.json"));
  assert.deepEqual(failed(noLock), ["lockfile"]);
});

test("só aceita Node 22, na versão local e em engines.node", () => {
  for (const nodeVersion of ["20.19.0", "24.1.0", "26.13.1"]) {
    assert.deepEqual(failed(project(), { nodeVersion }), ["Node local"], nodeVersion);
  }
  for (const node of ["22", "22.x", "^22.12.0", "~22.12", "v22.12.0"]) {
    assert.deepEqual(failed(project({}, { ...validPackage, engines: { node } })), [], node);
  }
  // Faixa aberta permite outra versão principal; não fixa o Node 22.
  for (const node of ["20.x", "24.x", ">=22", "22.x || 24.x", "220"]) {
    const root = project({}, { ...validPackage, engines: { node } });
    assert.deepEqual(failed(root), ["engines.node"], node);
  }
});

test("linha de comando devolve código 1 quando reprova", () => {
  const script = fileURLToPath(new URL("./preflight.mjs", import.meta.url));
  const { status, stdout } = spawnSync(process.execPath, [script, project()], { encoding: "utf8" });
  assert.equal(status, 1);
  assert.match(stdout, /H02 não aprovado/);
});
