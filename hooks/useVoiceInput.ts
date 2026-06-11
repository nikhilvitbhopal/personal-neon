'use client';

import { useEffect, useRef, useState } from 'react';

type SpeechRecognitionConstructor = new () => SpeechRecognition;

interface SpeechRecognition extends EventTarget {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  start: () => void;
  stop: () => void;
  onresult: ((event: SpeechRecognitionEvent) => void) | null;
  onerror: ((event: SpeechRecognitionErrorEvent) => void) | null;
  onend: (() => void) | null;
}

interface SpeechRecognitionAlternative {
  transcript: string;
  confidence?: number;
}

interface SpeechRecognitionResult {
  [index: number]: SpeechRecognitionAlternative | undefined;
}

interface SpeechRecognitionEvent {
  results: {
    length: number;
    [index: number]: SpeechRecognitionResult | undefined;
  };
}

interface SpeechRecognitionErrorEvent {
  error: string;
}

export function useVoiceInput() {
  const recognitionRef = useRef<SpeechRecognition | null>(null);
  const [isSupported, setSupported] = useState(false);
  const [isRecording, setRecording] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [confidence, setConfidence] = useState(0);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const SpeechRecognitionApi = (window as Window & { SpeechRecognition?: SpeechRecognitionConstructor; webkitSpeechRecognition?: SpeechRecognitionConstructor }).SpeechRecognition ?? (window as Window & { webkitSpeechRecognition?: SpeechRecognitionConstructor }).webkitSpeechRecognition;
    if (!SpeechRecognitionApi) return;
    const recognition = new SpeechRecognitionApi();
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.lang = 'en-US';
    recognition.onresult = (event) => {
      const latest = event.results[event.results.length - 1]?.[0];
      if (!latest) return;
      setTranscript(latest.transcript);
      setConfidence(latest.confidence ?? 0.86);
    };
    recognition.onerror = (event) => {
      setError(event.error);
      setRecording(false);
    };
    recognition.onend = () => setRecording(false);
    recognitionRef.current = recognition;
    setSupported(true);
  }, []);

  const start = () => {
    setError(null);
    setTranscript('');
    recognitionRef.current?.start();
    setRecording(true);
  };

  const stop = () => {
    recognitionRef.current?.stop();
    setRecording(false);
  };

  return { isSupported, isRecording, transcript, confidence, error, start, stop, setTranscript };
}
