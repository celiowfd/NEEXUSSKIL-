---
name: android-java-bridge
version: 1.0.0
description: Desenvolvimento Android (Java, AndroidX, ViewModel, Room, WorkManager) com armazenamento seguro de tokens via Keystore.
---
# Skill: `android-java-bridge`

## Quando usar
- Projetos com app Android nativo Java ou integração com API compartilhada.

## Inputs
- Contratos de API, requisitos mobile/offline, políticas de segurança.

## Regras
1. Compartilhar contratos de API com Web/PWA, sem presumir equivalência de implementação.
2. Armazenar tokens em armazenamento privado com proteção baseada no Android Keystore.
3. Gerar APK de teste e AAB assinado apenas em ambiente autorizado; nunca copiar keystore para Git ou Obsidian.

## Checklist
- [ ] Contratos versionados alinhados ao backend.
- [ ] Tokens/segredos fora do código e do Git.
- [ ] Build/teste em ambiente autorizado.

## Saída esperada
- Módulo Android seguro, testável e alinhado à API.

## Limites
- Especialização opcional; usar apenas em projetos Android.
