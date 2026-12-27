export function formatApiError({ code, message, requestId }) {
  return {
    error: {
      code: String(code || "INTERNAL_ERROR"),
      message: String(message || "Erro interno"),
      requestId: String(requestId || "req-unknown"),
    },
  };
}
