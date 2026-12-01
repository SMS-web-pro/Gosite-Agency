export const STALE_VALIDATED_DAYS = 1;

export function staleCutoff(nowMs: number, days = STALE_VALIDATED_DAYS): Date {
  return new Date(nowMs - days * 24 * 3_600_000);
}
