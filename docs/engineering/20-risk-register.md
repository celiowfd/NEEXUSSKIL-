# 20-risk-register

| ID | Descrição | Severidade | Mitigação | Status |
|---|---|---|---|---|
| R-001 | `node_modules` não instalado em `E:\GITHUB\Space_CFWD` (Duplo Verde `NOT_RUN`) | Média | Executar `npm.cmd install` e rodar `typecheck`, `lint`, `build` antes de `G01`/`F02` | Aberto |
| R-002 | `npm.ps1` bloqueado por ExecutionPolicy no PowerShell | Baixa | Utilizar `npm.cmd` no Windows | Mitigado |
| R-003 | Conta/plano real Hostinger não verificado (`UNKNOWN`) | Média | Manter `H1` como referência e bloquear deploy real até confirmação | Aberto |
| R-004 | Arquivos `.zip` grandes na raiz de `E:\GITHUB\Space_CFWD` (`worldmonitor-main.zip`, etc.) | Baixa | Garantir exclusão no `.gitignore` / pacote de deploy Hostinger | Aberto |
