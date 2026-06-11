import { NextResponse } from 'next/server';
import type { Task } from '@/types';
import { optimizeSchedule } from '@/utils/schedule-optimizer';

export async function POST(request: Request) {
  const body = (await request.json()) as { tasks?: Task[] };
  if (!Array.isArray(body.tasks)) {
    return NextResponse.json({ error: 'Tasks array is required' }, { status: 400 });
  }

  return NextResponse.json(optimizeSchedule(body.tasks));
}
