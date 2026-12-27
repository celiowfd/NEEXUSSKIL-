export function validateMinorConsent({ isMinor, guardianId, lgpdConsentAt }) {
  if (isMinor && (!guardianId || !lgpdConsentAt)) {
    throw new Error("Aluno menor de idade exige responsável e consentimento LGPD");
  }
  return true;
}
