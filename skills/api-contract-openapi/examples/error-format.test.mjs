import test from "node:test";
import assert from "node:assert/strict";
import { formatApiError } from "./error-format.mjs";

test("formata erro REST padrão sem vazar stack trace", () => {
  const res = formatApiError({
    code: "FORBIDDEN",
    message: "Acesso negado",
    requestId: "req-123",
  });
  assert.deepEqual(res, {
    error: { code: "FORBIDDEN", message: "Acesso negado", requestId: "req-123" },
  });
});
