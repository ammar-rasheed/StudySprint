export interface LeitnerCard {
  id: string;
  box: number;
}

export function getNextBox(currentBox: number, isCorrect: boolean): number {
  if (!isCorrect) {
    return 1;
  }
  return Math.min(5, currentBox + 1);
}

export function getNextStudyCard<T extends LeitnerCard>(cards: T[]): T | null {
  if (cards.length === 0) {
    return null;
  }

  return [...cards].sort((a, b) => a.box - b.box)[0];
}