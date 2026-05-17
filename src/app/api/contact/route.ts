import { NextResponse } from 'next/server';

// Stub. Wire up a provider (Resend / Postmark / webhook) before going live.
export async function POST() {
  return NextResponse.json(
    { ok: false, message: 'contact endpoint not configured' },
    { status: 501 },
  );
}
