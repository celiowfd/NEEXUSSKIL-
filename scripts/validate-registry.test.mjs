import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const repo = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const script = path.join(repo, "scripts", "validate-registry.mjs");

function run(change, ...args) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "neexus-"));
  try {
    fs.cpSync(repo, dir, { recursive: true, filter: (src) => path.basename(src) !== ".git" });
    // Parte de checksums corretos para que cada teste isole a própria alteração.
    spawnSync("node", [script, "--write"], { cwd: dir });
    const edit = (file, from, to) => {
      const target = path.join(dir, file);
      const text = fs.readFileSync(target, "utf8");
      assert.ok(text.includes(from), `"${from}" não encontrado em ${file}`);
      fs.writeFileSync(target, text.replace(from, to));
    };
    change({ dir, edit });
    const { status, stdout, stderr } = spawnSync("node", [script, ...args], { cwd: dir, encoding: "utf8" });
    return { status, out: stdout + stderr };
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
}

function fails(change, message, ...args) {
  const { status, out } = run(change, ...args);
  assert.equal(status, 1, out);
  assert.match(out, message);
}

test("aceita o repositório íntegro", () => {
  const { status, out } = run(() => {});
  assert.equal(status, 0, out);
});

test("aceita arquivos com fim de linha do Windows", () => {
  const { status, out } = run(({ dir }) => {
    const f = path.join(dir, "START.md");
    fs.writeFileSync(f, fs.readFileSync(f, "utf8").replace(/\r?\n/g, "\r\n"));
  });
  assert.equal(status, 0, out);
});

test("detecta conteúdo alterado sem atualizar checksum", () =>
  fails(({ dir }) => fs.appendFileSync(path.join(dir, "START.md"), "x\n"), /Checksum divergente.*START\.md/));

test("detecta arquivo auxiliar de skill fora dos checksums", () =>
  fails(
    ({ dir }) => fs.writeFileSync(path.join(dir, "skills/theme-engine-5/tokens.bin"), Buffer.from([0, 255, 13, 10])),
    /Checksum divergente em SHA256SUMS\.agents-skills: skills\/theme-engine-5\/tokens\.bin/,
  ));

test("detecta skill não registrada", () =>
  fails(({ dir }) => {
    fs.mkdirSync(path.join(dir, "skills/nova"));
    fs.writeFileSync(path.join(dir, "skills/nova/SKILL.md"), "---\nversion: 1.0.0\n---\n");
  }, /Não registrado.*skills\/nova/));

test("detecta item registrado sem arquivo", () =>
  fails(({ dir }) => fs.rmSync(path.join(dir, "agents/ux-architect.md")), /aponta para arquivo ausente/));

test("detecta versão de skill diferente do registro", () =>
  fails(({ edit }) => edit("skills/multi-tenant-mysql/SKILL.md", "version: ", "version: 9"), /Versão divergente/));

test("detecta versão do pacote divergente", () =>
  fails(({ dir }) => fs.writeFileSync(path.join(dir, "VERSION"), "0.0.1\n"), /Versão em MASTER-PROMPT\.md/));

test("detecta cópia do Master Prompt", () =>
  fails(({ dir }) => fs.writeFileSync(path.join(dir, "MASTER-PROMPT (1).md"), "x"), /Cópia do Master Prompt/));

test("detecta link quebrado", () =>
  fails(({ edit }) => edit("README.md", "(START.md)", "(START-PROMPT.md)"), /Link quebrado em README\.md/));

test("detecta seção inexistente do Master", () =>
  fails(({ edit }) => edit("agents/security-auditor.md", "Seção 6", "Seção 99"), /Seção inexistente.*99/));

test("detecta gate não definido", () =>
  fails(({ dir }) => fs.appendFileSync(path.join(dir, "START.md"), "G77\n"), /Fase ou gate não definido.*G77/));

test("--write não grava quando há outros erros", () =>
  fails(({ dir }) => fs.writeFileSync(path.join(dir, "VERSION"), "0.0.1\n"), /Versão em/, "--write"));
