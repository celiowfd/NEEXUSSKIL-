// Uso: node scripts/validate-registry.mjs [--write]
// Sem --write apenas confere; com --write regrava os checksums após validar o restante.
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";

const root = process.cwd();
const write = process.argv.includes("--write");
const errors = [];

const abs = (rel) => path.join(root, rel);
// Normaliza CRLF para que o hash seja igual no Windows e no Linux.
const read = (rel) => fs.readFileSync(abs(rel), "utf8").replace(/\r\n/g, "\n");

function walk(dir) {
  if (!fs.existsSync(abs(dir))) return [];
  return fs.readdirSync(abs(dir), { withFileTypes: true }).flatMap((e) => {
    if (e.name === ".git" || e.name === "node_modules") return [];
    const rel = dir === "." ? e.name : `${dir}/${e.name}`;
    return e.isDirectory() ? walk(rel) : [rel];
  });
}

const agentFiles = walk("agents").filter((f) => f.endsWith(".md") && f !== "agents/README.md");
const skillFiles = fs
  .readdirSync(abs("skills"), { withFileTypes: true })
  .filter((d) => d.isDirectory())
  .map((d) => `skills/${d.name}/SKILL.md`);
const mdFiles = walk(".").filter((f) => f.endsWith(".md"));

// 1. Registro: cada item existe, está registrado uma vez e tem a mesma versão.
const registry = new Map();
const ids = new Set();
for (const line of read("docs/engineering/16-skills-registry.md").split("\n")) {
  const cells = line.split("|").map((c) => c.trim().replace(/^`|`$/g, ""));
  if (!/^(SKL|AGT)-\d+$/.test(cells[1] ?? "")) continue;
  const [, id, , , version, origin] = cells;
  if (ids.has(id)) errors.push(`Registro: ID duplicado ${id}`);
  if (registry.has(origin)) errors.push(`Registro: ${origin} aparece mais de uma vez`);
  ids.add(id);
  registry.set(origin, { id, version });
  if (!fs.existsSync(abs(origin))) errors.push(`Registro: ${id} aponta para arquivo ausente ${origin}`);
}
for (const file of [...agentFiles, ...skillFiles]) {
  if (!fs.existsSync(abs(file))) {
    errors.push(`Arquivo ausente: ${file}`);
    continue;
  }
  const entry = registry.get(file);
  if (!entry) {
    errors.push(`Não registrado em 16-skills-registry.md: ${file}`);
    continue;
  }
  const version = read(file).match(/^(?:version:|- \*\*Versão:\*\*)\s*`?(\d+\.\d+\.\d+)/m)?.[1];
  if (version !== entry.version) {
    errors.push(`Versão divergente em ${file}: arquivo ${version ?? "sem versão"}, registro ${entry.version}`);
  }
}

// 2. Versão do pacote igual em todos os lugares que a declaram.
const version = read("VERSION").trim();
const declared = {
  "MASTER-PROMPT.md": /^Versão: (\d+\.\d+\.\d+)/m,
  "AGENT.md": /^version: (\d+\.\d+\.\d+)/m,
  "VERSIONING.md": /^Versão atual: (\d+\.\d+\.\d+)/m,
  "README.md": /^# .*?(\d+\.\d+\.\d+)/m,
  "MANIFEST.md": /ENGINE (\d+\.\d+\.\d+)/,
  "CHANGELOG.md": /^## (\d+\.\d+\.\d+)/m,
};
for (const [file, pattern] of Object.entries(declared)) {
  const found = read(file).match(pattern)?.[1];
  if (found !== version) errors.push(`Versão em ${file}: ${found ?? "ausente"}, esperado ${version}`);
}
const masterEntry = registry.get("MASTER-PROMPT.md");
if (masterEntry?.version !== version) {
  errors.push(`Versão do Master no registro: ${masterEntry?.version ?? "ausente"}, esperado ${version}`);
}

// 3. Fonte normativa única.
for (const f of fs.readdirSync(root)) {
  if (/^MASTER-PROMPT.+\.md$/i.test(f)) errors.push(`Cópia do Master Prompt: ${f}`);
}

// 4. Links relativos e seções do Master citadas pelos demais documentos.
const master = read("MASTER-PROMPT.md");
const sections = new Set([...master.matchAll(/^#{2,3} (\d+(?:\.\d+)?)/gm)].map((m) => m[1]));
for (const file of mdFiles) {
  const text = read(file).replace(/```[\s\S]*?```/g, "").replace(/`[^`\n]*`/g, "");
  for (const [, target] of text.matchAll(/\]\(([^)\s]+)\)/g)) {
    if (/^(?:[a-z][a-z+.-]*:|#)/i.test(target)) continue;
    const rel = decodeURIComponent(target.split("#")[0]);
    if (!fs.existsSync(path.resolve(root, path.dirname(file), rel))) {
      errors.push(`Link quebrado em ${file}: ${target}`);
    }
  }
  // Só linhas que citam o Master: outros documentos também têm seções numeradas.
  for (const line of text.split("\n")) {
    if (file !== "MASTER-PROMPT.md" && !/master/i.test(line)) continue;
    for (const [, list] of line.matchAll(/\bseç(?:ão|ões)\s+(\d+(?:\.\d+)?(?:(?:\s*,\s*|\s+e\s+)\d+(?:\.\d+)?)*)/gi)) {
      for (const n of list.match(/\d+(?:\.\d+)?/g)) {
        if (!sections.has(n)) errors.push(`Seção inexistente do Master citada em ${file}: ${n}`);
      }
    }
  }
}

// 5. Fases e gates usados nos documentos precisam estar definidos.
const definitions = master + read("docs/space/06-roadmap.md");
const codes = (text) => new Set(text.match(/\b[FGHS]\d{2}\b/g) ?? []);
const defined = codes(definitions);
for (const file of mdFiles) {
  for (const code of codes(read(file))) {
    if (!defined.has(code)) errors.push(`Fase ou gate não definido em ${file}: ${code}`);
  }
}

// 6. Checksums.
const agentsSkills = ["agents", "skills"].flatMap(walk);
const core = [
  ...fs.readdirSync(root).filter((f) => f.endsWith(".md") || f === "VERSION"),
  ...[".agents", "docs/space", "prompts", "templates", "scripts"].flatMap(walk),
];
const manifests = { SHA256SUMS: core, "SHA256SUMS.agents-skills": agentsSkills };
// Binários (com byte nulo) entram sem normalização de fim de linha.
const content = (rel) => {
  const raw = fs.readFileSync(abs(rel));
  return raw.includes(0) ? raw : read(rel);
};
const render = (files) =>
  files
    .sort()
    .map((f) => `${crypto.createHash("sha256").update(content(f)).digest("hex")}  ${f}\n`)
    .join("");

if (!write) {
  for (const [name, files] of Object.entries(manifests)) {
    const parse = (text) =>
      new Map(text.split("\n").filter(Boolean).map((l) => [l.slice(66), l.slice(0, 64)]));
    const actual = parse(render(files));
    const saved = parse(fs.existsSync(abs(name)) ? read(name) : "");
    for (const f of new Set([...actual.keys(), ...saved.keys()])) {
      if (actual.get(f) !== saved.get(f)) errors.push(`Checksum divergente em ${name}: ${f}`);
    }
  }
}

// 7. Catalog manifest
try {
  const { spawnSync } = await import("node:child_process");
  const args = [abs("scripts/generate-catalog.mjs")];
  if (!write) args.push("--check");
  const r = spawnSync(process.execPath, args, { cwd: root, encoding: "utf8" });
  if (r.status !== 0) errors.push(`Catalog: ${(r.stderr || r.stdout || "desatualizado").trim()}`);
} catch (e) {
  errors.push(`Catalog: falha ao validar (${e.message})`);
}

if (errors.length > 0) {
  console.error(`${errors.length} problema(s) encontrado(s):\n- ${errors.join("\n- ")}`);
  if (errors.some((e) => e.startsWith("Checksum"))) {
    console.error("Se a alteração foi revisada, atualize com: node scripts/validate-registry.mjs --write");
  }
  process.exit(1);
}
if (write) {
  for (const [name, files] of Object.entries(manifests)) fs.writeFileSync(abs(name), render(files), "utf8");
}
console.log(
  `OK: ${agentFiles.length} agentes e ${skillFiles.length} skills validados. Checksums ${write ? "atualizados" : "conferidos"}.`,
);
