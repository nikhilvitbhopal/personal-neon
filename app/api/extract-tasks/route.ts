import { NextResponse } from 'next/server';
import { extractTasks } from '@/utils/ai-extraction';

export async function POST(request: Request) {
  const body = (await request.json()) as { command?: string };
  if (!body.command || body.command.trim().length < 2) {
    return NextResponse.json({ error: 'Command is required' }, { status: 400 });
  }

  const tasks = await extractTasks(body.command);
  return NextResponse.json({ tasks });
}
