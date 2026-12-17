Ticket 2: Deploy to Vercel Early
Dependencies: Ticket 1 ONLY
Goal: Connect the studysprint repo to Vercel with Supabase environment variables so the live production URL is up and verifiable early.
Acceptance Criteria:
npm run build and npm test pass cleanly with zero TypeScript or lint errors.
Vercel project is linked to the studysprint Git repository with SUPABASE_URL and SUPABASE_ANON_KEY configured in Vercel Environment Variables.
Visiting the live Vercel URL loads /, creates a test deck in Supabase, and persists it across a hard page refresh.
Files to Create / Touch:
.env.example (verified up to date)
README.md (optional: brief local + Vercel env var notes)