---
name: file-upload-safe
version: 1.0.0
description: Upload seguro de arquivos (validação, armazenamento, acesso e limites).
---
# Skill: `file-upload-safe`

## Quando usar
- Upload de imagens/documentos/anexos.

## Inputs
- Tipos permitidos, tamanho máximo, destino (S3/local), regra de acesso.

## Regras / Passos
1. Validar tipo por magic bytes/extensão e tamanho no servidor.
2. Renomear arquivo (UUID), nunca usar nome do cliente como path.
3. Armazenar fora do webroot; acesso por URL assinada quando privado.
4. Scan antivírus/quarentena quando aplicável.
5. Limitar rate/quantidade; logar metadata (sem conteúdo sensível).

## Checklist
- [ ] Sem upload executável.
- [ ] Sem path traversal.
- [ ] ACL/tenant aplicado.
- [ ] Limites configurados.

## Saída esperada
- Fluxo de upload seguro e rastreável.

## Limites
- Scan/AV depende de infraestrutura.