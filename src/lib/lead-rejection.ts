export function rejectionReasonForMissing(missing: string[]): string {
  return `Champs manquants: ${missing.join(", ")}`;
}

export function isValidationBlocker(message: string): boolean {
  return /Champs manquants|Fiche client incomplète/i.test(message);
}

export function rejectionReasonFromMapResult(result: unknown): string | null {
  if (!result || typeof result !== "object") return null;
  const r = result as { rejected?: unknown; reason?: unknown };
  return r.rejected === true && typeof r.reason === "string" ? r.reason : null;
}
