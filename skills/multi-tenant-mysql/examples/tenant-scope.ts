/** Sessão já validada no servidor (veja a skill auth-oidc-session). */
export type TenantSession = Readonly<{ userId: string; tenantId: string; role: string }>;

export class ForbiddenError extends Error {
  readonly status = 403;
  readonly code = "FORBIDDEN";
  constructor() {
    // Mensagem genérica: não revela se o recurso existe em outro tenant.
    super("Acesso negado.");
    this.name = "ForbiddenError";
  }
}

/** Garante que o recurso pertence ao tenant da sessão. Falha fechada se faltar um dos lados. */
export function assertTenantScope(
  session: TenantSession,
  resourceTenantId: string | null | undefined,
): void {
  if (!session?.tenantId || !resourceTenantId || session.tenantId !== resourceTenantId) {
    throw new ForbiddenError();
  }
}
