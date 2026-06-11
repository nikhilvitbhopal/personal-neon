import { NextResponse } from 'next/server';
import type { Task } from '@/types';

const tasks: Task[] = [];

export async function GET() {
  return NextResponse.json({ tasks });
}

export async function POST(request: Request) {
  const task = (await request.json()) as Task;
  const saved = { ...task, id: task.id || crypto.randomUUID(), createdAt: task.createdAt || new Date().toISOString() };
  tasks.unshift(saved);
  return NextResponse.json({ task: saved, id: saved.id }, { status: 201 });
}
