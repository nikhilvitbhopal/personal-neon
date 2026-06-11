import { NextResponse } from 'next/server';

export async function PUT(request: Request, { params }: { params: { id: string } }) {
  const patch = (await request.json()) as Record<string, unknown>;
  return NextResponse.json({ task: { id: params.id, ...patch } });
}

export async function DELETE(_request: Request, { params }: { params: { id: string } }) {
  return NextResponse.json({ success: true, id: params.id });
}
