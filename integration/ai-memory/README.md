# AI-Memory Integration
Upstream: https://github.com/akitaonrails/ai-memory

Integração opcional para memória operacional, captura/recall e handoff multiagente. Não instalar automaticamente. Antes do piloto:
- fixar commit/tag e revisar licença, segurança e tratamento de dados;
- verificar ambiente (Windows/WSL2) e compatibilidade;
- inspecionar hooks/MCP e plano de instalação;
- isolar por projeto/usuário;
- desabilitar provedores externos no piloto;
- exigir aprovação manual para auto-improve (`require_approval = true`, conforme schema da versão);
- manter scheduler desligado até validação;
- testar vazamento entre workspaces, prompt injection, retenção, backup e rollback.
AI-Memory não é autoridade normativa; Obsidian é espelho curado. Instalação e testes ainda precisam ser realizados.
