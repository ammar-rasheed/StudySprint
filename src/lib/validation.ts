export type ValidationResult<T> =
  | { ok: true; value: T }
  | { ok: false; error: string };

export function validateDeckTitle(input: unknown): ValidationResult<string> {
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

export function validateCardInput(
  front: unknown,
  back: unknown
): ValidationResult<{ front: string; back: string }> {
  if (typeof front !== "string" || typeof back !== "string") {
    return { ok: false, error: "Front and back must be strings." };
  }

  const trimmedFront = front.trim();
  const trimmedBack = back.trim();

  if (trimmedFront.length === 0) {
    return { ok: false, error: "Front text is required." };
  }

  if (trimmedBack.length === 0) {
    return { ok: false, error: "Back text is required." };
  }

  if (trimmedFront.length > 500 || trimmedBack.length > 500) {
    return {
      ok: false,
      error: "Front and back must each be 500 characters or fewer.",
    };
  }

  return {
    ok: true,
    value: { front: trimmedFront, back: trimmedBack },
  };
}