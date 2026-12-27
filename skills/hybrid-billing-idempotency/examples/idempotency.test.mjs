import test from "node:test";
import assert from "node:assert/strict";
import { processIdempotentPayment } from "./idempotency.mjs";

test("processa pagamento inédito e ignora duplicata com mesma idempotencyKey", () => {
  const first = processIdempotentPayment({
    tenantId: "t-1",
    idempotencyKey: "key-abc",
    amount: 100,
  });
  const second = processIdempotentPayment({
    tenantId: "t-1",
    idempotencyKey: "key-abc",
    amount: 100,
  });
  assert.equal(first.status, "PROCESSED");
  assert.equal(second.status, "DUPLICATE_IGNORED");
});
