/** Papéis de docs/engineering/03-domain.md. */
export type Role = "ADMIN_TENANT" | "INSTRUTOR" | "FINANCEIRO" | "RESPONSAVEL" | "ALUNO";
export type VerifiedSession = Readonly<{ userId: string; tenantId: string; role: Role }>;

export type GuardDeps = {
  /** Lê e valida a sessão no servidor. Com Auth.js: async () => (await auth())?.user?.id ?? null */
  getUserId: (request: Request) => Promise<string | null>;
  /** Busca tenant e papel no banco a cada requisição: revogar acesso vale na hora. */
  loadMembership: (userId: string) => Promise<{ tenantId: string; role: Role } | null>;
  /** Origem pública do app, por exemplo https://app.exemplo.com.br */
  appOrigin: string;
  /** Recebe o erro interno; o cliente só recebe o requestId. */
  logError?: (requestId: string, error: unknown) => void;
};

type Handler = (request: Request, session: VerifiedSession) => Promise<Response>;

const SAFE_METHODS = new Set(["GET", "HEAD", "OPTIONS"]);

function errorResponse(status: number, code: string, message: string, requestId: string) {
  return Response.json(
    { error: { code, message, requestId } },
    { status, headers: { "Cache-Control": "no-store" } },
  );
}

/** Cria o envelope que toda rota privada usa: secured(["ADMIN_TENANT"], handler). */
export function createGuard(deps: GuardDeps) {
  const appOrigin = new URL(deps.appOrigin).origin;

  return function secured(allowedRoles: readonly Role[], handler: Handler) {
    return async function guarded(request: Request): Promise<Response> {
      const requestId = crypto.randomUUID();
      const forbidden = () => errorResponse(403, "FORBIDDEN", "Acesso negado.", requestId);
      try {
        // CSRF: mutação com cookie só é aceita vinda do próprio app. Sem Origin, nega.
        if (!SAFE_METHODS.has(request.method) && request.headers.get("origin") !== appOrigin) {
          return forbidden();
        }

        const userId = await deps.getUserId(request);
        if (!userId) {
          return errorResponse(401, "UNAUTHENTICATED", "Faça login para continuar.", requestId);
        }

        const membership = await deps.loadMembership(userId);
        if (!membership || !allowedRoles.includes(membership.role)) return forbidden();

        return await handler(request, {
          userId,
          tenantId: membership.tenantId,
          role: membership.role,
        });
      } catch (error) {
        // Só o 403 de domínio (ForbiddenError) é traduzido; o resto vira 500 sem detalhes.
        if (error instanceof Error && "status" in error && error.status === 403) {
          return forbidden();
        }
        deps.logError?.(requestId, error);
        return errorResponse(500, "INTERNAL", "Erro interno.", requestId);
      }
    };
  };
}

/** Falha na inicialização se faltar configuração. Nunca use valor padrão para segredo. */
export function readAuthEnv(env: Record<string, string | undefined>) {
  const required = (name: string) => {
    const value = env[name]?.trim();
    if (!value) throw new Error(`Variável obrigatória ausente: ${name}`);
    return value;
  };
  const secret = required("AUTH_SECRET");
  if (secret.length < 32) throw new Error("AUTH_SECRET deve ter ao menos 32 caracteres.");
  const appOrigin = new URL(required("APP_ORIGIN"));
  if (env.NODE_ENV === "production" && appOrigin.protocol !== "https:") {
    throw new Error("APP_ORIGIN deve usar https em produção.");
  }
  return {
    secret,
    appOrigin: appOrigin.origin,
    issuer: required("OIDC_ISSUER"),
    clientId: required("OIDC_CLIENT_ID"),
    clientSecret: required("OIDC_CLIENT_SECRET"),
  };
}
