#!/usr/bin/env node
// Verificação antes do deploy (gate H02). Só lê o projeto; não publica nada.
// Uso: node preflight.mjs <pasta-do-projeto> [--run]
//   --run  executa também test, typecheck, lint e build
// Saída 0 apenas quando todos os itens estão em PASS.
import { execFileSync, spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

// Conferido em docs.hostinger.com/node.js/build-settings em 2026-12-27.
// 18 também aparece lá, mas o Next.js 16 exige Node >= 20.9.
export const HOSTINGER_NODE_MAJORS = [20, 22, 24];
const isSupportedNode = (major, minor) =>
  HOSTINGER_NODE_MAJORS.includes(major) && (major !== 20 || minor >= 9);
const GREEN_SCRIPTS = ["test", "typecheck", "lint", "build"];
const SKIP_DIRS = new Set([".git", "node_modules", ".next", "dist", "coverage"]);

const FORBIDDEN_FILE =
  /(^|\/)(\.env(\.(?!example$|sample$|template$)[^/]+)?|id_rsa|id_ed25519|[^/]+\.(jks|keystore|pem|key|p12|pfx|zip))$/i;
const SECRET_PATTERNS = [
  [/-----BEGIN [A-Z ]*PRIVATE KEY-----/, "chave privada"],
  [/\bAKIA[0-9A-Z]{16}\b/, "chave AWS"],
  [/\bgh[pousr]_[A-Za-z0-9]{36,}\b/, "token GitHub"],
  [/\bsk_live_[A-Za-z0-9]{16,}\b/, "chave Stripe de produção"],
  [/\bNEXT_PUBLIC_\w*(SECRET|PASSWORD|PRIVATE|TOKEN)\w*/, "segredo com prefixo NEXT_PUBLIC_"],
];

function listFiles(root) {
  try {
    // Com Git, avalia o que está versionado: é isso que o deploy por repositório envia.
    const out = execFileSync("git", ["ls-files", "-z"], {
      cwd: root,
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
      maxBuffer: 64 * 1024 * 1024,
    });
    const tracked = out.split("\0").filter(Boolean);
    if (tracked.length > 0) return { source: "git", files: tracked };
  } catch {
    // Sem Git: percorre a pasta inteira.
  }
  const files = [];
  const walk = (dir) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        if (!SKIP_DIRS.has(entry.name)) walk(full);
      } else if (entry.isFile()) {
        files.push(path.relative(root, full).split(path.sep).join("/"));
      }
    }
  };
  walk(root);
  return { source: "pasta", files };
}

function findSecrets(root, files) {
  const found = [];
  for (const file of files) {
    const full = path.join(root, file);
    const stat = fs.lstatSync(full, { throwIfNoEntry: false });
    if (!stat?.isFile() || stat.size > 1024 * 1024) continue;
    const text = fs.readFileSync(full, "utf8");
    for (const [pattern, label] of SECRET_PATTERNS) {
      // Informa o arquivo e o tipo, nunca o valor encontrado.
      if (pattern.test(text)) found.push(`${file} (${label})`);
    }
  }
  return found;
}

export function preflight(root, { run = false, nodeVersion = process.versions.node } = {}) {
  const results = [];
  const add = (name, ok, detail) => results.push({ name, status: ok ? "PASS" : "FAIL", detail });

  let pkg;
  try {
    pkg = JSON.parse(fs.readFileSync(path.join(root, "package.json"), "utf8"));
  } catch (error) {
    add("package.json", false, `ausente ou inválido: ${error.message}`);
    return results;
  }
  const scripts = pkg.scripts ?? {};

  const pinned = String(pkg.engines?.node ?? "").match(/^\s*(?:\^|~|>=)?\s*v?(\d+)(?:\.(\d+))?/);
  add(
    "engines.node",
    // Sem versão menor ("20" ou "20.x"), vale a mais recente da linha.
    pinned !== null && isSupportedNode(Number(pinned[1]), Number(pinned[2] ?? Infinity)),
    `declarado: ${pkg.engines?.node ?? "nada"}; aceitos: 20.9+, 22 e 24`,
  );
  add(
    "Node local",
    isSupportedNode(...nodeVersion.split(".").map(Number)),
    `v${nodeVersion}; teste na mesma versão principal que vai para a Hostinger`,
  );

  const locks = ["package-lock.json", "yarn.lock", "pnpm-lock.yaml", "bun.lock", "bun.lockb"];
  const presentLocks = locks.filter((f) => fs.existsSync(path.join(root, f)));
  add("lockfile", presentLocks.length === 1, presentLocks.join(", ") || "nenhum");

  const missing = [...GREEN_SCRIPTS, "start"].filter((name) => !scripts[name]);
  add("scripts", missing.length === 0, missing.length ? `faltam: ${missing.join(", ")}` : "completos");
  add(
    "script lint",
    !/\bnext lint\b/.test(scripts.lint ?? ""),
    "o Next.js 16 removeu `next lint`; use `eslint .`",
  );

  const { source, files } = listFiles(root);
  const forbidden = files.filter((f) => FORBIDDEN_FILE.test(f));
  add("arquivos proibidos", forbidden.length === 0, forbidden.join(", ") || `nenhum (${source})`);
  const secrets = findSecrets(root, files);
  add("segredos no código", secrets.length === 0, secrets.join(", ") || "nenhum padrão conhecido");

  for (const name of GREEN_SCRIPTS) {
    if (!run || !scripts[name]) {
      results.push({ name: `npm run ${name}`, status: "NOT_RUN", detail: run ? "sem script" : "use --run" });
      continue;
    }
    // shell: true permite achar npm.cmd no Windows sem depender do npm.ps1.
    const { status } = spawnSync(`npm run ${name}`, { cwd: root, shell: true, stdio: "inherit" });
    add(`npm run ${name}`, status === 0, `código de saída ${status}`);
  }
  return results;
}

export const isReady = (results) => results.every((r) => r.status === "PASS");

if (process.argv[1] && import.meta.url === pathToFileURL(fs.realpathSync(process.argv[1])).href) {
  const args = process.argv.slice(2);
  const root = path.resolve(args.find((a) => !a.startsWith("--")) ?? ".");
  const results = preflight(root, { run: args.includes("--run") });
  for (const r of results) console.log(`${r.status.padEnd(7)}  ${r.name}: ${r.detail}`);
  const ready = isReady(results);
  console.log(
    ready
      ? "\nH02 PASS. Produção ainda exige staging (H03) e aprovação humana (H04)."
      : "\nH02 não aprovado: há itens em FAIL ou NOT_RUN.",
  );
  process.exitCode = ready ? 0 : 1;
}
