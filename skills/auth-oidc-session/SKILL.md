---
name: auth-oidc-session
version: 1.1.0
description: Autenticação OIDC/Auth.js com sessão server-side, cookies HttpOnly/Secure/SameSite e extração segura de tenant_id e role. Use ao criar login, proteger rota ou Server Action, ou revisar sessão, papéis e CSRF.
---
# Skill: `auth-oidc-session`

O provedor OIDC diz **quem** é a pessoa. O banco do app diz **a qual tenant** ela pertence e **o que** pode fazer. A decisão acontece no servidor, em cada rota.

## Quando usar
- Login, proteção de rotas/Server Actions, revisão de sessão/papéis/CSRF.

## Inputs
- Provider OIDC, variáveis de ambiente, modelo de membership/tenant, rotas a proteger.

## Regras
1. Nunca simular autenticação ou hardcodar credenciais padrão.
2. Sessão validada no servidor; `tenant_id` e `role` sempre derivados da credencial verificada.
3. Cookies com `HttpOnly`, `Secure`, `SameSite` e proteção CSRF quando aplicável.

## Passo a passo
1. **Ambiente:** valide as variáveis na inicialização com `readAuthEnv`, sem valor padrão para segredo.
2. **Auth.js:** configure o provedor OIDC e a sessão em banco (abaixo).
3. **Rotas:** copie [session-guard.ts](examples/session-guard.ts) para `src/lib/` e envolva toda rota privada com `secured(papéis, handler)`.
4. **Testes:** adapte os casos `NEGATIVO` de [session-guard.test.ts](examples/session-guard.test.ts).

## Exemplo

```ts
// src/auth.ts
import NextAuth from "next-auth";
import { adapter } from "@/db/auth-adapter"; // adaptador do ORM escolhido no projeto
import { readAuthEnv } from "@/lib/session-guard";

export const authEnv = readAuthEnv(process.env);

export const { handlers, auth, signIn, signOut } = NextAuth({
  adapter,
  secret: authEnv.secret,
  session: { strategy: "database", maxAge: 60 * 60 * 8 },
  providers: [
    {
      id: "oidc",
      name: "Login institucional",
      type: "oidc",
      issuer: authEnv.issuer,
      clientId: authEnv.clientId,
      clientSecret: authEnv.clientSecret,
    },
  ],
  callbacks: {
    session({ session, user }) {
      session.user.id = user.id;
      return session;
    },
  },
});
```

```ts
// src/lib/guard.ts
export const secured = createGuard({
  getUserId: async () => (await auth())?.user?.id ?? null,
  loadMembership: (userId) => usersRepository.findActiveMembership(userId),
  appOrigin: authEnv.appOrigin,
  logError: (requestId, error) => logger.error({ requestId, error }), // logger com PII mascarada
});

// src/app/api/v1/students/route.ts
export const GET = secured(["ADMIN_TENANT", "INSTRUTOR"], async (_request, session) =>
  Response.json({ data: await students.list(session) }),
);
```

`findActiveMembership` é a única consulta que não recebe tenant, porque é ela que o descobre. Busque por `userId` e devolva `null` para usuário ou tenant inativo.

## Ambiente

| Variável | Observação |
|---|---|
| `AUTH_SECRET` | Gere com `npx auth secret`; um valor por ambiente |
| `AUTH_TRUST_HOST` | `true` quando o app roda atrás do proxy da hospedagem |
| `APP_ORIGIN` | URL pública com `https`, usada na checagem de CSRF |
| `OIDC_ISSUER`, `OIDC_CLIENT_ID`, `OIDC_CLIENT_SECRET` | Do provedor; nunca com prefixo `NEXT_PUBLIC_` |

Verificado em 2026-12-27: o Auth.js v5 (`next-auth@beta`) ainda é beta e o `latest` no npm é a v4. Fixe a versão exata e registre a escolha em ADR.

## Comandos

```sh
# Testes da guarda; não precisa instalar nada (Node >= 22.18)
node --test skills/auth-oidc-session/examples/session-guard.test.ts

# Em staging: rota privada sem cookie deve responder 401
curl -s -o /dev/null -w "%{http_code}\n" https://staging.exemplo.com.br/api/v1/students

# Em staging: conferir HttpOnly, Secure e SameSite nos cookies
curl -s -D - -o /dev/null https://staging.exemplo.com.br/api/auth/csrf
```

O segundo `curl` mostra só os cookies emitidos antes do login. Confira o `__Secure-authjs.session-token` no navegador, depois de entrar.

## Erros comuns

| Erro | Correção |
|---|---|
| Proteger só no `proxy.ts` (antigo `middleware.ts`) | Usá-lo apenas para redirecionar; a [documentação do Next.js](https://nextjs.org/docs/app/getting-started/proxy) diz que não é solução completa de autorização |
| Esconder o botão na tela e deixar a API aberta | `secured([...])` na rota e teste com papel sem permissão |
| `process.env.AUTH_SECRET ?? "dev"` | `readAuthEnv`, que interrompe a inicialização |
| Guardar `role` em JWT de longa duração | Ler o vínculo no banco a cada requisição |
| Server Action sem checagem | Tratar como endpoint público: validar sessão e papel dentro dela |
| Passar webhook por `secured` | Webhook não tem cookie nem `Origin`: use rota própria com assinatura verificada |

## Pronto quando
- [ ] Toda rota privada tem teste de `401` e de `403` por papel.
- [ ] Remover o vínculo de um usuário bloqueia a próxima requisição.
- [ ] Mutação com `Origin` diferente ou ausente dá `403`.
- [ ] Nenhum segredo tem valor padrão ou prefixo `NEXT_PUBLIC_`.

## Saída esperada
- Sessão server-side segura, guards reutilizáveis e testes negativos 401/403/CSRF.

## Limites
- Especialização opcional; N/A para Neexus (sem DB/auth de produto). Não hardcodar segredos.

Fontes: [sessão no Auth.js](https://authjs.dev/guides/extending-the-session). Skills relacionadas: [multi-tenant-mysql](../multi-tenant-mysql/SKILL.md) e [hybrid-billing-idempotency](../hybrid-billing-idempotency/SKILL.md) (webhooks).
