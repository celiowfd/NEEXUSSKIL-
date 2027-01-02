import fs from 'fs';
const cat = JSON.parse(fs.readFileSync('catalog.json', 'utf8'));
const groups = {
  'Frontend/UI': ['ui-', 'frontend', 'ux-', 'design-system', 'a11y', 'web-vitals', 'pwa', 'error-boundary', 'form-table', 'dashboard-crud', 'onboarding-empty-states', 'media-image-optimization'],
  'Backend/API': ['api-', 'webhook', 'background-jobs', 'search-indexing', 'email-transactional', 'file-upload', 'caching-cdn', 'payment-checkout', 'notifications-', 'import-export-csv', 'billing-'],
  'Dados/DB': ['db-', 'supabase', 'migration', 'backup-restore', 'wordpress-rest'],
  'Segurança': ['security', 'secrets', 'rate-limiting', 'prompt-safety', 'headers-csp', 'privacy-lgpd', 'admin-rbac'],
  'DevOps/Release': ['docker', 'hostinger', 'ci-quality', 'release-', 'incident-runbook', 'dependency-upgrade', 'git-worktrees', 'healthcheck', 'slo-sli-observability', 'cron-scheduler', 'dns-domain-ssl'],
  'Qualidade/Testes': ['testing', 'tdd', 'qa-', 'code-review', 'pr-audit', 'debugging', 'tech-debt', 'refactor', 'load-testing'],
  'Produto/Processo': ['prd-', 'feature-mvp', 'mvp-', 'product-discovery', 'docs-obsidian', 'open-source-bootstrap', 'oss-import', 'skill-authoring', 'agent-orchestration', 'ai-model', 'analytics-instrumentation', 'content-seo', 'content-moderation'],
  'Mobile/Integrações': ['android', 'pwa-offline'],
  'SaaS/Tenant': ['multi-tenant', 'tenant-onboarding-provisioning'],
};
function pick(name) {
  const n = name.toLowerCase();
  for (const [g, keys] of Object.entries(groups)) if (keys.some((k) => n.includes(k))) return g;
  return 'Outros';
}
const by = {};
for (const s of cat.skills) { const g = pick(s.name); (by[g] = by[g] || []).push(s); }
let out = '# Catálogo de Skills por Categoria\n\nGerado a partir de `catalog.json` (visão de navegação; registry continua canônico).\n\n';
for (const g of Object.keys(groups).concat(['Outros'])) {
  const items = by[g]; if (!items || !items.length) continue;
  out += `## ${g} (${items.length})\n`;
  for (const it of items) out += `- ${it.id} \`${it.name}\` — ${it.path}\n`;
  out += '\n';
}
fs.writeFileSync('docs/engineering/17-skills-catalog-by-category.md', out, 'utf8');
console.log('ok');
