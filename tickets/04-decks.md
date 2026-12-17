Ticket 4: Leitner Study Mode (Flip Card & Box Progression)
Dependencies: Ticket 3
Goal: Implement single-pass Leitner study mode at /decks/[id]/study with self-graded flip cards and persistent box progression across sessions.
Acceptance Criteria:
getNextBox and sortCardsForStudy pass Vitest unit tests (correct: +1 up to 5; wrong: reset to 1; sort: box ASC, created_at ASC).
Visiting /decks/[id]/study with 0 cards shows "No cards to study yet." and a link back to /decks/[id].
Study session loads cards once in box ASC, created_at ASC order and steps through them in a single pass without mid-session re-sorting.
Each card shows Card X of N, current Box badge, front text, and Show Answer; clicking Show Answer reveals back + Missed it and Got it buttons.
Clicking Got it or Missed it disables both buttons while saving to POST /api/cards/[id]/review, updates cards.box in Postgres, and advances to the next card.
Completing the pass shows X / N got it with Back to Deck and Study Again; starting a new session reflects the updated boxes and priority order.
Files to Create / Touch:
src/lib/leitner.ts (getNextBox, sortCardsForStudy)
src/lib/leitner.test.ts
src/app/api/cards/[id]/review/route.ts (POST /api/cards/[id]/review)
src/app/decks/[id]/study/page.tsx (force-dynamic server loader)
src/components/StudySession.tsx (client flip-card & single-pass state)