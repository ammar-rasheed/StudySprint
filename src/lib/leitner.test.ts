import { describe, expect, it } from "vitest";
import { getNextStudyCard, getNextBox } from "./leitner";

describe("Leitner box logic", () => {
  it("moves a card in box 2 to box 3 when answered correctly", () => {
    expect(getNextBox(2, true)).toBe(3);
  });

  it("keeps a card in box 5 when answered correctly", () => {
    expect(getNextBox(5, true)).toBe(5);
  });

  it("sends a card in box 4 back to box 1 when answered wrong", () => {
    expect(getNextBox(4, false)).toBe(1);
  });

  it("picks the card from the lowest box first given boxes 3, 1, 2", () => {
    const cards = [
      { id: "c3", box: 3 },
      { id: "c1", box: 1 },
      { id: "c2", box: 2 },
    ];

    expect(getNextStudyCard(cards)?.id).toBe("c1");
  });
});