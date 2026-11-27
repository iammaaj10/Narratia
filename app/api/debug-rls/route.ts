import { NextResponse } from "next/server";

// ⛔ This debug endpoint has been disabled in production.
// It was used during development to test Supabase RLS policies.
// Never expose raw database queries without authentication.
export async function GET() {
  return NextResponse.json(
    { error: "This endpoint is disabled." },
    { status: 404 }
  );
}
