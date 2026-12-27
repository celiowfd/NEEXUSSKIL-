export function scanForExposedSecrets(content) {
  const patterns = [
    /BEGIN PRIVATE KEY/,
    /AKIA[0-9A-Z]{16}/,
    /ghp_[A-Za-z0-9]{20,}/,
    /sk-[A-Za-z0-9]{20,}/,
  ];
  return patterns.some((re) => re.test(content));
}
