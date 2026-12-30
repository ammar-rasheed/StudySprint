"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { FormEvent, useEffect, useState } from "react";

type Card = {
  id: string;
  deck_id: string;
  front: string;
  back: string;
  box?: number;
};

type Deck = {
  id: string;
  title: string;
};

export default function DeckDetailPage() {
  const params = useParams<{ id: string }>();
  const deckId = params?.id;

  const [deck, setDeck] = useState<Deck | null>(null);
  const [cards, setCards] = useState<Card[]>([]);
  const [front, setFront] = useState("");
  const [back, setBack] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editFront, setEditFront] = useState("");
  const [editBack, setEditBack] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  async function loadDeckAndCards() {
    if (!deckId) return;
    setLoading(true);
    setError(null);

    try {
      const [deckRes, cardsRes] = await Promise.all([
        fetch(`/api/decks/${deckId}`),
        fetch(`/api/decks/${deckId}/cards`),
      ]);

      const deckData = await deckRes.json();
      if (!deckRes.ok) {
        throw new Error(deckData.error ?? "Deck not found");
      }

      const cardsData = await cardsRes.json();
      if (!cardsRes.ok) {
        throw new Error(cardsData.error ?? "Failed to load cards");
      }

      setDeck(deckData.deck ?? deckData);
      setCards(cardsData.cards ?? []);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load deck");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadDeckAndCards();
  }, [deckId]);

  async function handleAddCard(e: FormEvent) {
    e.preventDefault();
    if (!deckId) return;
    setError(null);

    try {
      const res = await fetch(`/api/decks/${deckId}/cards`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ front, back }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Failed to add card");

      const created = data.card ?? data;
      setCards((prev) => [created, ...prev]);
      setFront("");
      setBack("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to add card");
    }
  }

  function startEdit(card: Card) {
    setEditingId(card.id);
    setEditFront(card.front);
    setEditBack(card.back);
  }

  async function handleSaveEdit(cardId: string) {
    setError(null);
    try {
      const res = await fetch(`/api/cards/${cardId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ front: editFront, back: editBack }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Failed to update card");

      const updated = data.card ?? data;
      setCards((prev) => prev.map((c) => (c.id === cardId ? { ...c, ...updated } : c)));
      setEditingId(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to update card");
    }
  }

  async function handleDeleteCard(cardId: string) {
    setError(null);
    try {
      const res = await fetch(`/api/cards/${cardId}`, { method: "DELETE" });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error ?? "Failed to delete card");
      }
      setCards((prev) => prev.filter((c) => c.id !== cardId));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to delete card");
    }
  }

  return (
    <main className="mx-auto max-w-2xl px-6 py-12">
      <Link href="/" className="text-sm text-gray-600 hover:text-black">
        ← Back to Decks
      </Link>

      {loading ? (
        <p className="mt-6 text-sm text-gray-500">Loading deck...</p>
      ) : error ? (
        <p className="mt-6 text-sm text-red-600" role="alert">
          {error}
        </p>
      ) : (
        <>
          <h1 className="mt-3 text-2xl font-bold tracking-tight">
            {deck?.title ?? "Deck"}
          </h1>

          <form onSubmit={handleAddCard} className="mt-6 space-y-3 rounded-md border border-gray-200 p-4">
            <h2 className="text-sm font-semibold">Add a Flashcard</h2>
            <input
              type="text"
              value={front}
              onChange={(e) => setFront(e.target.value)}
              placeholder="Front (question or prompt)"
              className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm"
            />
            <input
              type="text"
              value={back}
              onChange={(e) => setBack(e.target.value)}
              placeholder="Back (answer)"
              className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm"
            />
            <button
              type="submit"
              className="rounded-md bg-black px-4 py-2 text-sm font-medium text-white hover:bg-gray-800"
            >
              Add Card
            </button>
          </form>

          <section className="mt-8">
            <h2 className="text-lg font-semibold">Cards ({cards.length})</h2>
            {cards.length === 0 ? (
              <p className="mt-3 text-sm text-gray-500">No cards in this deck yet.</p>
            ) : (
              <ul className="mt-3 space-y-3">
                {cards.map((card) => (
                  <li key={card.id} className="rounded-md border border-gray-200 p-4">
                    {editingId === card.id ? (
                      <div className="space-y-2">
                        <input
                          type="text"
                          value={editFront}
                          onChange={(e) => setEditFront(e.target.value)}
                          className="w-full rounded-md border border-gray-300 px-3 py-1.5 text-sm"
                        />
                        <input
                          type="text"
                          value={editBack}
                          onChange={(e) => setEditBack(e.target.value)}
                          className="w-full rounded-md border border-gray-300 px-3 py-1.5 text-sm"
                        />
                        <div className="flex gap-2">
                          <button
                            type="button"
                            onClick={() => handleSaveEdit(card.id)}
                            className="rounded bg-black px-3 py-1 text-xs font-medium text-white"
                          >
                            Save
                          </button>
                          <button
                            type="button"
                            onClick={() => setEditingId(null)}
                            className="rounded border border-gray-300 px-3 py-1 text-xs"
                          >
                            Cancel
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <p className="text-sm font-medium">{card.front}</p>
                          <p className="mt-1 text-sm text-gray-600">{card.back}</p>
                          {card.box !== undefined && (
                            <span className="mt-2 inline-block rounded bg-gray-100 px-2 py-0.5 text-xs text-gray-700">
                              Box {card.box}
                            </span>
                          )}
                        </div>
                        <div className="flex gap-2">
                          <button
                            type="button"
                            onClick={() => startEdit(card)}
                            className="rounded border border-gray-300 px-2.5 py-1 text-xs hover:bg-gray-50"
                          >
                            Edit
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteCard(card.id)}
                            className="rounded border border-red-200 px-2.5 py-1 text-xs text-red-600 hover:bg-red-50"
                          >
                            Delete
                          </button>
                        </div>
                      </div>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </section>
        </>
      )}
    </main>
  );
}