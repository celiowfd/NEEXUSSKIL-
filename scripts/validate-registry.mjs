import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";

const root = process.cwd();
const registryPath = path.join(root, "docs", "engineering", "16-skills-registry.md");
const registry = fs.readFileSync(registryPath, "utf8");

const agentFiles = fs
  .readdirSync(path.join(root, "agents"))
  .filter((f) => f.endsWith(".md") && f !== "README.md");

const skillDirs = fs
  .readdirSync(path.join(root, "skills"), { withFileTypes: true })
  .filter((d) => d.isDirectory())
  .map((d) => d.name);

const missing = [];
for (const f of agentFiles) {
  if (!registry.includes(`agents/${f}`)) missing.push(`agents/${f}`);
}
for (const d of skillDirs) {
  if (!registry.includes(`skills/${d}/SKILL.md`)) missing.push(`skills/${d}/SKILL.md`);
}

if (missing.length > 0) {
  console.error("Itens não registrados em 16-skills-registry.md:", missing);
  process.exit(1);
}

const filesToHash = [
  ...agentFiles.map((f) => `agents/${f}`),
  ...skillDirs.map((d) => `skills/${d}/SKILL.md`),
  "agents/README.md",
  "skills/README.md",
].sort();

const lines = filesToHash.map((rel) => {
  const hash = crypto
    .createHash("sha256")
    .update(fs.readFileSync(path.join(root, rel)))
    .digest("hex");
  return `${hash}  ${rel}`;
});

fs.writeFileSync(path.join(root, "SHA256SUMS.agents-skills"), lines.join("\n") + "\n", "utf8");
console.log(`OK: ${agentFiles.length} agentes e ${skillDirs.length} skills validados. SHA256SUMS.agents-skills atualizado.`);
