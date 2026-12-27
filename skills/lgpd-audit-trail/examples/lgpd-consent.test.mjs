import test from "node:test";
import assert from "node:assert/strict";
import { validateMinorConsent } from "./lgpd-consent.mjs";

test("bloqueia menor sem responsável ou consentimento LGPD", () => {
  assert.throws(() => validateMinorConsent({ isMinor: true }), /consentimento LGPD/);
});

test("aprova menor com responsável e consentimento LGPD", () => {
  assert.equal(
    validateMinorConsent({
      isMinor: true,
      guardianId: "grd-1",
      lgpdConsentAt: "2026-12-27T11:22:00Z",
    }),
    true
  );
});
