import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  const signature = request.headers.get('x-signature');
  const expected = process.env.PAYMENT_WAVE_SECRET || process.env.PAYMENT_OM_SECRET;

  if (!expected || signature !== expected) {
    return NextResponse.json({ ok: false }, { status: 401 });
  }

  const event = await request.json().catch(() => null);
  // TODO: match order, update status, trigger revalidation.
  console.log('payment-webhook', event);

  return NextResponse.json({ ok: true });
}
