---
name: hostinger-first-deploy
version: 1.1.0
description: Fluxo normativo Hostinger First (H1 Web App Node.js -> H2 VPS -> H3 via ADR) com gates H00-H05. Use ao escolher hospedagem, preparar pacote ou ficha hPanel, publicar, verificar ou reverter um deploy.
---
# Skill: `hostinger-first-deploy`

## Quando usar
- Escolher hospedagem, preparar pacote/ficha hPanel, publicar, verificar ou reverter deploy Hostinger.

## Inputs
- Inventário do app, plano Hostinger, domínio/SSL, variáveis de ambiente (nomes), evidências de build.

## Regras
1. Avaliar `H1` (Hostinger Web App Node.js) antes de propor `H2` (VPS) ou `H3` (cloud externa).
2. Validar `npm.cmd run typecheck`, `lint`, `build` e `test` (Duplo Verde) antes de gerar ficha hPanel.
3. Nunca publicar segredos, `.env`, keystores ou arquivos `.zip` de acervo no pacote de deploy.
4. Exigir aprovação humana (`GO/NO-GO`) antes de qualquer deploy em produção.

## H1 ou H2?

| Necessidade | Nível |
|---|---|
| Next.js, API REST, MySQL, tarefas curtas dentro da requisição | `H1` |
| WebSocket, fila ou worker sempre ligado | `H2` |
| Docker, Redis próprio ou controle do sistema operacional | `H2` |
| Requisito que H1 e H2 comprovadamente não atendem | `H3`, com ADR aprovado |

No `H1` o app é desligado após um período sem tráfego e volta na próxima requisição. Por isso `setInterval` e filas em memória não são confiáveis ali.

## Gates

| Gate | O que comprova | Evidência |
|---|---|---|
| `H00` | Conta, plano e domínio identificados | Inventário preenchido |
| `H01` | Requisitos cabem no nível escolhido | Tabela acima e ADR |
| `H02` | Build reproduzível e ficha completa | Saída do `preflight.mjs --run` |
| `H03` | Staging com auth, isolamento, TLS, logs, backup e restore testados | Relatório de testes |
| `H04` | `GO` de uma pessoa responsável | Nome, data e commit aprovado |
| `H05` | Produção respondendo após o deploy | Smoke test |

`FAIL` ou `NOT_RUN` em um gate impede o seguinte.

## Passo a passo

### 1. Verificar o projeto (`H02`)

O projeto usa **Node 22** no computador, no CI e na Hostinger. Com o [nvm-windows](https://github.com/coreybutler/nvm-windows), ele convive com outras versões:

```powershell
nvm install 22
nvm use 22
node --version    # v22.x
```

O suporte oficial ao Node 22 [termina em 2027-04-30](https://github.com/nodejs/Release). Planeje a troca para o 24 antes disso: altere `NODE_MAJOR` no script, `engines.node`, o CI e a ficha.

```powershell
node skills/hostinger-first-deploy/scripts/preflight.mjs E:\caminho\do\projeto --run
```

O [preflight.mjs](scripts/preflight.mjs) confere versão do Node, lockfile, scripts, arquivos proibidos e padrões comuns de segredo, e depois roda as quatro etapas do Duplo Verde. Ele não publica nada. Passar nele não substitui uma ferramenta dedicada de varredura de segredos.

### 2. Preencher a ficha hPanel

| Campo | Valor para Next.js 16 |
|---|---|
| Framework | Next.js |
| Versão do Node | 22, com `"engines": { "node": "22.x" }` no `package.json` |
| Diretório raiz | `/`, ou a subpasta em monorepo |
| Script de build | `build` |
| Diretório de saída | `.next` |
| Arquivo de entrada | Vazio (o Next.js não precisa) |
| Gerenciador de pacotes | O mesmo do lockfile |
| Variáveis | Somente os **nomes** na ficha; valores direto no hPanel |
| Commit aprovado | SHA completo |
| Responsável pelo `GO` | Nome e data |

### 3. Enviar
- **Por repositório:** o deploy dispara a cada push na branch conectada. Conecte uma branch protegida, na qual só entra merge já aprovado. Do contrário, o push contorna o `H04`.
- **Por arquivo:** gere o pacote a partir do commit, assim arquivos não versionados ficam de fora:

```sh
git archive --format=zip --output=../deploy.zip HEAD
git archive --format=tar HEAD | tar -tf -    # lista o que vai no pacote
```

### 4. Smoke test (`H05`)

```sh
URL=https://app.exemplo.com.br
curl -fsS -o /dev/null -w "home %{http_code} %{time_total}s\n" "$URL/"
curl -s -o /dev/null -w "API sem login %{http_code} (esperado 401)\n" "$URL/api/v1/students"
curl -s -o /dev/null -w "HTTP %{http_code} -> %{redirect_url} (esperado https)\n" "http://app.exemplo.com.br/"
```

Entre também com um usuário de teste e confira os logs no hPanel.

### 5. Reverter
1. No hPanel, volte para o deploy anterior; a versão antiga fica guardada e não precisa de novo build.
2. Repita o smoke test e registre o motivo.
3. O rollback não desfaz migração de banco. Por isso, toda migração precisa funcionar com a versão anterior do código: veja [db-migration-backup](../db-migration-backup/SKILL.md).

## Erros comuns

| Erro | Correção |
|---|---|
| Testar em Node 26 e publicar em Node 22 | Use Node 22 também no computador; a Hostinger lista só 18, 20, 22 e 24 |
| Script `lint` com `next lint` | Removido no Next.js 16; use `eslint .` |
| Script de build que inicia servidor | `build` só compila; caso contrário estoura o tempo limite |
| Mudar `NEXT_PUBLIC_*` e só reiniciar | É gravada no build: exige novo deploy |
| `npm` bloqueado no PowerShell | Use `npm.cmd`; não reduza a ExecutionPolicy |

## Testes da skill

```sh
node --test skills/hostinger-first-deploy/scripts/preflight.test.mjs
```

## Saída esperada
- Decisão H1/H2/H3, ficha de deploy, smoke test e runbook de rollback.

## Limites
- Especialização opcional; N/A para Neexus. Não publicar sem GO/NO-GO humano.

## Fontes
Consultadas em 2026-12-27; confirme no plano real antes do `H01`: [visão geral](https://docs.hostinger.com/node.js/overview), [configurações de build](https://docs.hostinger.com/node.js/build-settings), [como publicar um app Node.js](https://www.hostinger.com/support/how-to-deploy-a-nodejs-website-in-hostinger/) e [migração para o Next.js 16](https://nextjs.org/docs/app/guides/upgrading/version-16).
