import fs from 'fs';
import path from 'path';

const root = process.cwd();
const check = process.argv.includes('--check');
const reg = fs.readFileSync(path.join(root, 'docs/engineering/16-skills-registry.md'), 'utf8');
const rows = reg.split(/\r?\n/).filter((l) => /^\| (AGT|SKL)-\d+ \|/.test(l));
const agents = [];
const skills = [];
for (const l of rows) {
  const cols = l.split('|').map((s) => s.trim()).filter(Boolean);
  const [id, name, type, version, p, status, obs] = cols;
  const clean = (s) => (s || '').replace(/^`|`$/g, '');
  const item = { id: clean(id), name: clean(name), type: clean(type), version: clean(version), path: clean(p), status: clean(status), notes: clean(obs) };
  if (item.id.startsWith('AGT')) agents.push(item);
  else skills.push(item);
}
const catalog = {
  name: 'neexus',
  version: fs.readFileSync(path.join(root, 'VERSION'), 'utf8').trim(),
  generatedAt: new Date().toISOString().slice(0, 10),
  counts: { agents: agents.length, skills: skills.length, total: agents.length + skills.length },
  agents,
  skills,
};
const out = JSON.stringify(catalog, null, 2) + '\n';
const target = path.join(root, 'catalog.json');
if (check) {
  const existing = fs.existsSync(target) ? fs.readFileSync(target, 'utf8') : '';
  // ignore generatedAt line for check
  const norm = (s) => s.replace(/"generatedAt": ".*"/, '"generatedAt": "<date>"');
  if (norm(existing) !== norm(out)) {
    console.error('catalog.json desatualizado. Rode: node scripts/generate-catalog.mjs');
    process.exit(1);
  }
  console.log(`catalog.json OK: ${agents.length} agentes, ${skills.length} skills`);
} else {
  fs.writeFileSync(target, out, 'utf8');
  console.log(`catalog.json: ${agents.length} agentes, ${skills.length} skills`);
}
