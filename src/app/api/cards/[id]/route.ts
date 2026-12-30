import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";

export async function PATCH(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const body = await req.json().catch(() => null);

  if (!body || typeof body !== "object") {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const isBoxOnlyUpdate =
    body.box !== undefined && body.front === undefined && body.back === undefined;

  if (isBoxOnlyUpdate) {
    const box = body.box;
    if (typeof box !== "number" || !Number.isInteger(box) || box < 1 || box > 5) {
      return NextResponse.json(
        { error: "Box must be an integer between 1 and 5" },
        { status: 400 }
      );
    }

    const { data, error } = await supabase
      .from("cards")
      .update({ box })
      .eq("id", id)
      .select()
      .single();

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ card: data });
  }

  const front = typeof body?.front === "string" ? body.front.trim() : "";
  const back = typeof body?.back === "string" ? body.back.trim() : "";

  if (!front || !back) {
    return NextResponse.json(
      { error: "Both front and back are required" },
      { status: 400 }
    );
  }

  if (front.length > 500 || back.length > 500) {
    return NextResponse.json(
      { error: "Front and back must be 500 characters or fewer" },
      { status: 400 }
    );
  }

  const { data, error } = await supabase
    .from("cards")
    .update({ front, back })
    .eq("id", id)
    .select()
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ card: data });
}

export async function DELETE(
  _req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;

  const { error } = await supabase.from("cards").delete().eq("id", id);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ deleted: true });
}