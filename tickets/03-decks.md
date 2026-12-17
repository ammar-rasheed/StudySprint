Ticket 3: Cards Table, Deck Detail Page & Add Card
Dependencies: Ticket 1
Goal: Add the cards table and /decks/[id] page so users can inspect a deck's cards (with Leitner box badges) and add new plain-text flashcards.
Acceptance Criteria:
cards table exists in Supabase Postgres with id, deck_id (on delete cascade), front, back, box (1–5, default 1), created_at, and cards_deck_box_idx.
Visiting /decks/[id] shows the deck title, a list of its cards with Box 1–Box 5 badges, and an Add Card form with 0/200 character counters.
Submitting valid front and back text creates a card in Box 1 and renders it in the list immediately.
Empty front shows "Front is required."; empty back shows "Back is required."; >200 trimmed chars shows "Front/Back must be 200 characters or fewer."
Study Deck button is disabled when the deck has 0 cards and enabled (linking to /decks/[id]/study) when it has ≥ 1 card.
Vitest unit tests pass for validateCardText.
Files to Create / Touch:
supabase/schema.sql (append cards table + cards_deck_box_idx)
src/lib/validation.ts (add validateCardText)
src/lib/validation.test.ts (add card validation tests)
src/app/api/decks/[id]/cards/route.ts (POST /api/decks/[id]/cards)
src/app/decks/[id]/page.tsx (force-dynamic deck detail + card list)
src/components/AddCardForm.tsx
src/app/page.tsx (update deck list query to show accurate card counts)