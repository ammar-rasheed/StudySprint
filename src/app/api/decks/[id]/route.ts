import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";

export async function GET(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;

  const { data: deck, error: deckError } = await supabase
    .from("decks")
    .select("id, title, created_at")
    .eq("id", id)
    .single();

  if (deckError || !deck) {
    return NextResponse.json({ error: "Deck not found." }, { status: 404 });
  }

  const { data: cards, error: cardsError } = await supabase
    .from("cards")
    .select("id, deck_id, front, back, box, created_at")
    .eq("deck_id", id)
    .order("created_at", { ascending: false });

  if (cardsError) {
    return NextResponse.json({ error: cardsError.message }, { status: 500 });
  }

  return NextResponse.json({ deck, cards: cards ?? [] });
}