import { revalidatePath, revalidateTag } from 'next/cache';
import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  const secret = process.env.REVALIDATE_SECRET;
  const provided = new URL(request.url).searchParams.get('secret');

  if (!secret || provided !== secret) {
    return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
  }

  const body = await request.json().catch(() => ({} as { path?: string; tag?: string }));
  if (body.path) revalidatePath(body.path);
  if (body.tag) revalidateTag(body.tag);

  return NextResponse.json({ revalidated: true, path: body.path, tag: body.tag });
}
