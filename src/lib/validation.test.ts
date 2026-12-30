import { describe, it, expect } from "vitest";
import { validateDeckTitle } from "./validation";

describe("validateDeckTitle", () => {
  it("accepts a valid title and trims surrounding whitespace", () => {
    expect(validateDeckTitle("  System Design  ")).toEqual({
      ok: true,
      value: "System Design",
    });
  });

  it("rejects an empty string or whitespace-only title", () => {
    expect(validateDeckTitle("").ok).toBe(false);
    expect(validateDeckTitle("   ").ok).toBe(false);
  });

  it("rejects a non-string input", () => {
    expect(validateDeckTitle(undefined).ok).toBe(false);
    expect(validateDeckTitle(123).ok).toBe(false);
  });

  it("accepts a title of exactly 100 characters", () => {
    const title = "a".repeat(100);
    expect(validateDeckTitle(title)).toEqual({
      ok: true,
      value: title,
    });
  });

  it("rejects a title longer than 100 characters", () => {
    const title = "a".repeat(101);
    expect(validateDeckTitle(title).ok).toBe(false);
  });
});