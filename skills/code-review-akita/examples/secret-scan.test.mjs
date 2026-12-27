import test from "node:test";
import assert from "node:assert/strict";
import { scanForExposedSecrets } from "./secret-scan.mjs";

test("detecta token GitHub exposto", () => {
  assert.equal(scanForExposedSecrets("token=ghp_1234567890123456789012345"), true);
});

test("aceita código limpo sem segredos", () => {
  assert.equal(scanForExposedSecrets("const port = process.env.PORT ?? 3000;"), false);
});
