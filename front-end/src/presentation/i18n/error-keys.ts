export const FINANCE_ERROR_KEYS = ["loadFailed", "operationFailed"] as const;

export type FinanceErrorKey = (typeof FINANCE_ERROR_KEYS)[number];

export function isFinanceErrorKey(value: string): value is FinanceErrorKey {
  return (FINANCE_ERROR_KEYS as readonly string[]).includes(value);
}
