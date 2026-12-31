---
name: pdf-report-export
version: 1.0.0
description: Exportação de relatórios/PDF com layout confiável e dados seguros.
---
# Skill: `pdf-report-export`

## Quando usar
- Gerar PDF/relatório para download, envio ou impressão.

## Inputs
- Dados, template, branding, paginação.

## Regras / Passos
1. Template HTML/print CSS ou gerador dedicado.
2. Validar dados antes de renderizar.
3. Paginação, cabeçalho/rodapé, data/versão.
4. Proteger dados sensíveis (acesso/tenant).
5. Testar arquivo final (abre, conteúdo correto).

## Checklist
- [ ] Sem dado de outro tenant.
- [ ] Layout não quebra.
- [ ] Metadados corretos.

## Saída esperada
- PDF/relatório fiel e seguro.

## Limites
- Renderização varia por engine.