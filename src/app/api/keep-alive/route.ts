import { createClient } from "@supabase/supabase-js";
import { connection, NextResponse } from "next/server";

// Daily database read so the Supabase Free project is not paused for inactivity.
export async function GET() {
  await connection(); // run on every request, never at build time

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) {
    return NextResponse.json({ ok: false, error: "missing env" }, { status: 500 });
  }

  const supabase = createClient(url, key, { auth: { persistSession: false } });
  const { error } = await supabase.from("keep_alive").select("id").limit(1);

  if (error) {
    console.error("keep-alive failed:", error.message);
    return NextResponse.json({ ok: false }, { status: 500 });
  }
  return NextResponse.json({ ok: true });
}
