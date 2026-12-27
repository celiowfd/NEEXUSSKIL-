const seenKeys = new Set();

export function processIdempotentPayment({ tenantId, idempotencyKey, amount }) {
  if (!tenantId || !idempotencyKey || amount <= 0) {
    throw new Error("tenantId, idempotencyKey e amount > 0 são obrigatórios");
  }
  const compositeKey = `${tenantId}:${idempotencyKey}`;
  if (seenKeys.has(compositeKey)) {
    return { status: "DUPLICATE_IGNORED", compositeKey };
  }
  seenKeys.add(compositeKey);
  return { status: "PROCESSED", compositeKey };
}
