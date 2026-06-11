import { NextResponse } from 'next/server';

export async function POST() {
  return NextResponse.json(
    {
      text: '',
      confidence: 0,
      message: 'Browser Web Speech API is the primary voice path. Whisper transcription can be added here when audio upload is enabled.'
    },
    { status: 501 }
  );
}
