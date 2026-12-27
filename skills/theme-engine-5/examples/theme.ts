export const THEMES = ["ametista", "rubi", "onix", "safira", "ambar"] as const;
export const MODES = ["light", "dark"] as const;
export type ThemePreference = { theme: (typeof THEMES)[number]; mode: (typeof MODES)[number] };

export const DEFAULT_THEME: ThemePreference = { theme: "ametista", mode: "light" };

const isOneOf = <T extends string>(list: readonly T[], value: unknown): value is T =>
  list.includes(value as T);

/** Leitura (banco ou cookie): valor desconhecido cai no padrão e a página continua abrindo. */
export function resolveTheme(raw: unknown): ThemePreference {
  const { theme, mode } = (raw ?? {}) as Record<string, unknown>;
  return {
    theme: isOneOf(THEMES, theme) ? theme : DEFAULT_THEME.theme,
    mode: isOneOf(MODES, mode) ? mode : DEFAULT_THEME.mode,
  };
}

/** Escrita (PATCH /api/v1/tenant/theme): valor desconhecido devolve null, e a rota responde 400. */
export function parseThemeInput(raw: unknown): ThemePreference | null {
  const { theme, mode } = (raw ?? {}) as Record<string, unknown>;
  return isOneOf(THEMES, theme) && isOneOf(MODES, mode) ? { theme, mode } : null;
}

/** Atributos do <html>, gerados no servidor para a tela não piscar no tema errado. */
export function themeAttributes({ theme, mode }: ThemePreference) {
  return {
    "data-theme": theme,
    className: mode === "dark" ? "dark" : "",
    style: { colorScheme: mode },
  };
}
