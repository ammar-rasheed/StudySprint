import { describe, it, expect } from "vitest";
import { validateDeckTitle, validateCardInput } from "./validation";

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

describe("validateCardInput", () => {
  it("accepts valid front and back strings and trims whitespace", () => {
    expect(
      validateCardInput(
        "  What is CAP?  ",
        "  Consistency, Availability, Partition tolerance  "
      )
    ).toEqual({
      ok: true,
      value: {
        front: "What is CAP?",
        back: "Consistency, Availability, Partition tolerance",
      },
    });
  });

  it("rejects empty or whitespace-only front", () => {
    expect(validateCardInput("", "Back text").ok).toBe(false);
    expect(validateCardInput("   ", "Back text").ok).toBe(false);
  });

  it("rejects empty or whitespace-only back", () => {
    expect(validateCardInput("Front text", "").ok).toBe(false);
    expect(validateCardInput("Front text", "   ").ok).toBe(false);
  });

  it("rejects non-string inputs", () => {
    expect(validateCardInput(undefined, "Back").ok).toBe(false);
    expect(validateCardInput("Front", 42).ok).toBe(false);
  });

  it("rejects front or back longer than 500 characters", () => {
    expect(validateCardInput("a".repeat(501), "Valid back").ok).toBe(false);
    expect(validateCardInput("Valid front", "b".repeat(501)).ok).toBe(false);
  });
});