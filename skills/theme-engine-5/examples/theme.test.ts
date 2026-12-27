import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { DEFAULT_THEME, MODES, parseThemeInput, resolveTheme, themeAttributes, THEMES } from "./theme.ts";

const css = readFileSync(new URL("./themes.css", import.meta.url), "utf8");

function block(selector: string): Record<string, string> {
  const start = css.indexOf(`\n${selector} {`);
  assert.notEqual(start, -1, `seletor ausente: ${selector}`);
  const body = css.slice(css.indexOf("{", start) + 1, css.indexOf("}", start));
  return Object.fromEntries([...body.matchAll(/--([\w-]+):\s*(#[0-9a-f]{6});/g)].map((m) => [m[1], m[2]]));
}

function tokens(theme: string, mode: string) {
  const light = { ...block(":root"), ...block(`[data-theme="${theme}"]`) };
  return mode === "light" ? light : { ...light, ...block(".dark"), ...block(`[data-theme="${theme}"].dark`) };
}

/** Razão de contraste da WCAG 2.2. */
function contrast(a: string, b: string) {
  const luminance = (hex: string) => {
    const [r, g, bl] = [1, 3, 5].map((i) => {
      const c = Number.parseInt(hex.slice(i, i + 2), 16) / 255;
      return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * r! + 0.7152 * g! + 0.0722 * bl!;
  };
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi! + 0.05) / (lo! + 0.05);
}

const PAIRS: [string, string, number][] = [
  ["foreground", "background", 4.5],
  ["muted-foreground", "background", 4.5],
  ["muted-foreground", "muted", 4.5],
  ["primary-foreground", "primary", 4.5],
  ["primary", "background", 4.5],
  ["ring", "background", 3], // indicador de foco: componente não textual
];

for (const theme of THEMES) {
  for (const mode of MODES) {
    test(`${theme}/${mode}: contraste WCAG AA`, () => {
      const t = tokens(theme, mode);
      for (const [fg, bg, min] of PAIRS) {
        assert.ok(t[fg] && t[bg], `token ausente: ${fg} ou ${bg}`);
        const ratio = contrast(t[fg], t[bg]);
        assert.ok(ratio >= min, `${fg} sobre ${bg}: ${ratio.toFixed(2)}, mínimo ${min}`);
      }
    });
  }
}

test("todos os temas definem os mesmos tokens, nos dois modos", () => {
  const expected = ["primary", "primary-foreground", "ring"];
  for (const theme of THEMES) {
    for (const suffix of ["", ".dark"]) {
      assert.deepEqual(Object.keys(block(`[data-theme="${theme}"]${suffix}`)).sort(), expected);
    }
  }
});

test("leitura inválida cai no tema padrão; escrita inválida é recusada", () => {
  for (const raw of [null, undefined, "x", {}, { theme: "verde", mode: "neon" }]) {
    assert.deepEqual(resolveTheme(raw), DEFAULT_THEME);
    assert.equal(parseThemeInput(raw), null);
  }
  assert.deepEqual(parseThemeInput({ theme: "rubi", mode: "dark" }), { theme: "rubi", mode: "dark" });
});

test("atributos do <html> combinam com os seletores do CSS", () => {
  assert.deepEqual(themeAttributes({ theme: "onix", mode: "dark" }), {
    "data-theme": "onix",
    className: "dark",
    style: { colorScheme: "dark" },
  });
});
