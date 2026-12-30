export type ValidationResult =
  | { ok: true; value: string }
  | { ok: false; error: string };

export function validateDeckTitle(input: unknown): ValidationResult {
  if (typeof input !== "string") {
    return { ok: false, error: "Deck title must be a string." };
  }

  const trimmed = input.trim();

  if (trimmed.length === 0) {
    return { ok: false, error: "Deck title is required." };
  }

  if (trimmed.length > 100) {
    return { ok: false, error: "Deck title must be 100 characters or fewer." };
  }

  return { ok: true, value: trimmed };
}