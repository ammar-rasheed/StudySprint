import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";
import { validateDeckTitle } from "@/lib/validation";

export async function GET() {
  const { data, error } = await supabase
    .from("decks")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ decks: data ?? [] });
}

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const titleCheck = validateDeckTitle(body?.title);

  if (titleCheck.ok === false) {
    return NextResponse.json({ error: titleCheck.error }, { status: 400 });
  }

  const { data, error } = await supabase
    .from("decks")
    .insert({ title: titleCheck.value })
    .select()
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ deck: data }, { status: 201 });
}