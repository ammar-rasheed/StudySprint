"use client";

import Link from "next/link";
import { FormEvent, useEffect, useState } from "react";

type Deck = {
  id: string;
  title: string;
  created_at: string;
};

export default function HomePage() {
  const [decks, setDecks] = useState<Deck[]>([]);
  const [title, setTitle] = useState("");
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function loadDecks() {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/decks");
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Failed to load decks");
      setDecks(data.decks ?? []);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load decks");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadDecks();
  }, []);

  async function handleCreateDeck(e: FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    try {
      const res = await fetch("/api/decks", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Failed to create deck");

      setDecks((prev) => [data.deck, ...prev]);
      setTitle("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to create deck");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="mx-auto max-w-2xl px-6 py-12">
      <h1 className="text-3xl font-bold tracking-tight">StudySprint</h1>
      <p className="mt-2 text-sm text-gray-600">
        Create a deck or open one to manage flashcards.
      </p>

      <form onSubmit={handleCreateDeck} className="mt-6 flex gap-2">
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="New deck title (e.g., AWS Solutions Architect)"
          maxLength={100}
          className="flex-1 rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-black focus:outline-none"
        />
        <button
          type="submit"
          disabled={submitting}
          className="rounded-md bg-black px-4 py-2 text-sm font-medium text-white hover:bg-gray-800 disabled:opacity-50"
        >
          {submitting ? "Creating..." : "Create Deck"}
        </button>
      </form>

      {error && (
        <p className="mt-3 text-sm text-red-600" role="alert">
          {error}
        </p>
      )}

      <section className="mt-8">
        <h2 className="text-lg font-semibold">Your Decks</h2>

        {loading ? (
          <p className="mt-3 text-sm text-gray-500">Loading decks...</p>
        ) : decks.length === 0 ? (
          <p className="mt-3 text-sm text-gray-500">
            No decks yet. Create your first deck above.
          </p>
        ) : (
          <ul className="mt-3 space-y-2">
            {decks.map((deck) => (
              <li key={deck.id}>
                <Link
                  href={`/decks/${deck.id}`}
                  className="block rounded-md border border-gray-200 px-4 py-3 text-sm font-medium hover:border-black hover:bg-gray-50"
                >
                  {deck.title}
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}