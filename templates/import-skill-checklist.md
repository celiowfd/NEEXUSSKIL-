# Checklist de importação/adaptação OSS (Neexus)

- [ ] **Origem:** repo/path/URL/commit identificados
- [ ] **Licença:** verificada e compatível (registrar arquivo/trecho)
- [ ] **Proveniência:** autor/repo/fonte original registrados
- [ ] **Auditoria:** prompt/script revisado (sem instruções maliciosas, sem exfiltração, sem comandos destrutivos)
- [ ] **Adaptação:** convertido para padrão Neexus (não copiar em massa)
- [ ] **Registro:** entrada em `docs/engineering/16-skills-registry.md`
- [ ] **Validação:** `node scripts/validate-registry.mjs --write` PASS
- [ ] **Testes:** `node --test scripts/validate-registry.test.mjs` PASS (se aplicável)
- [ ] **Escopo:** sem segredos/PII; sem DB/app no Neexus
- [ ] **Aprovação humana:** antes de publicar/push/release