---
name: theme-engine-5
version: 1.1.0
description: Motor único de 5 temas (Ametista, Rubi, Ônix, Safira, Âmbar) com modos claro/escuro via CSS variables + Tailwind 4 + shadcn/ui. Use ao criar ou ajustar tema, token de cor, modo escuro ou a preferência visual do tenant.
---
# Skill: `theme-engine-5`

O tema muda **valores de tokens**, nunca componentes. Um botão usa `bg-primary` e funciona nas dez combinações.

## Quando usar
- Criar/ajustar tema, tokens de cor, modo escuro ou preferência visual.

## Inputs
- Paleta/tokens da marca, componentes UI, requisitos de contraste/acessibilidade.

## Regras
1. Nunca duplicar componentes ou aplicações para criar temas.
2. Usar `[data-theme="ametista|rubi|onix|safira|ambar"]` e `.dark` sobre tokens semânticos (`--primary`, `--ring`, `--background`, `--foreground`).
3. `ametista` é o tema padrão; persistência de tema e modo por `tenant_id`.

## Passo a passo
1. Copie [themes.css](examples/themes.css) para o CSS global. As cores são uma proposta que passa em contraste AA; troque pelos valores da marca e rode os testes de novo.
2. Copie [theme.ts](examples/theme.ts): `resolveTheme` para ler, `parseThemeInput` para gravar.
3. Aplique o tema no `<html>` pelo servidor.

```tsx
// src/app/layout.tsx
export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const preference = resolveTheme(await loadTenantTheme()); // busca pelo tenant da sessão
  return (
    <html lang="pt-BR" {...themeAttributes(preference)}>
      <body className="bg-background text-foreground">{children}</body>
    </html>
  );
}
```

```ts
// src/app/api/v1/tenant/theme/route.ts
export const PATCH = secured(["ADMIN_TENANT"], async (request, session) => {
  const input = parseThemeInput(await request.json().catch(() => null));
  if (!input) {
    const error = { code: "INVALID_THEME", message: "Tema inválido.", requestId: crypto.randomUUID() };
    return Response.json({ error }, { status: 400 });
  }
  await tenants.updateTheme(session, input); // WHERE id = session.tenantId
  return Response.json({ data: input });
});
```

`secured` vem de [auth-oidc-session](../auth-oidc-session/SKILL.md).

## Componentes

```tsx
// ERRADO: cor fixa e condição por tema.
<button className={theme === "rubi" ? "bg-red-700" : "bg-purple-700"}>Salvar</button>

// CERTO: um componente para todos os temas.
<button className="bg-primary text-primary-foreground focus-visible:ring-2 focus-visible:ring-ring">
  Salvar
</button>
```

## Comandos

```sh
# Contraste das 10 combinações, tokens completos e validação (Node >= 22.18)
node --test skills/theme-engine-5/examples/theme.test.ts
```

```sh
# No app: cores fixas em componentes, que deveriam ser tokens
git grep -nE "(bg|text|border|ring)-(red|purple|violet|blue|amber|orange|zinc|gray|slate)-[0-9]{2,3}" -- "*.tsx"
```

## Erros comuns

| Erro | Correção |
|---|---|
| `[data-theme="x"] .dark` com espaço | Sem espaço: os dois ficam no mesmo `<html>` |
| Definir o tema em `useEffect` | Gerar os atributos no servidor; senão a tela pisca |
| `--color-primary` com valor fixo em `@theme` | `@theme inline` apontando para `var(--primary)` |
| Texto branco sobre âmbar claro | `--primary-foreground` próprio em cada modo |
| Aceitar qualquer texto como tema | `parseThemeInput` e resposta `400` |

## Pronto quando
- [ ] Os testes de contraste passam com as cores finais.
- [ ] O `git grep` acima não encontra cor fixa nova.
- [ ] Recarregar a página não mostra outro tema antes do correto.
- [ ] Trocar o tema de um tenant não altera o de outro.

## Saída esperada
- Motor de temas por tokens (sem duplicar componentes) com persistência segura.

## Limites
- Não hardcodar cor por tema em componentes. Validar acessibilidade.
