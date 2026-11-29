export function rejectionReasonForMissing(missing: string[]): string {
  return `Champs manquants: ${missing.join(", ")}`;
}

export function isValidationBlocker(message: string): boolean {
  return /Champs manquants|Fiche client incomplète|non configuré|requis/i.test(message);
}
