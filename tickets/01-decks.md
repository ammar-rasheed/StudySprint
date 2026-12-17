Ticket 1: Foundation, Decks Table & Home Page (List + Create Deck)
Dependencies: None
Goal: Set up Supabase, Vitest, and the core / page so users can view all decks and create a new deck persisted in Postgres.
Acceptance Criteria:
decks table exists in Supabase Postgres with id, title (1–100 chars), and created_at.
When no decks exist, / displays "No decks yet. Create your first deck above."
Submitting a valid deck title creates a row in decks, clears the form, and displays the deck in the list (with 0 cards and a link to /decks/[id]).
Submitting an empty/whitespace title shows "Deck title is required."; submitting >100 trimmed characters shows "Deck title must be 100 characters or fewer."
Vitest unit tests pass for validateDeckTitle.
Files to Create / Touch:
package.json (add @supabase/supabase-js, vitest, "test": "vitest run")
.env.local & .env.example (SUPABASE_URL, SUPABASE_ANON_KEY)
supabase/schema.sql (decks table)
src/lib/supabase.ts
src/lib/validation.ts (validateDeckTitle)
src/lib/validation.test.ts
src/app/api/decks/route.ts (POST /api/decks)
src/app/page.tsx (force-dynamic deck list + empty state)
src/components/CreateDeckForm.tsx