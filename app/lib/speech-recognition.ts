interface SpeechRecognitionResultEvent {
  resultIndex: number;
  results: ArrayLike<ArrayLike<{ transcript: string }>>;
}

interface SpeechRecognitionInstance {
  continuous: boolean;
  interimResults: boolean;
  onresult: (event: SpeechRecognitionResultEvent) => void;
  onend: () => void;
  onerror: () => void;
  start(): void;
  stop(): void;
}

type SpeechRecognitionConstructor = new () => SpeechRecognitionInstance;

export function isSpeechRecognitionAvailable(): boolean {
  return (
    "webkitSpeechRecognition" in globalThis || "SpeechRecognition" in globalThis
  );
}

export function startDictation(
  onResult: (text: string) => void,
  onEnd: () => void,
): () => void {
  const browser = globalThis as typeof globalThis & {
    SpeechRecognition?: SpeechRecognitionConstructor;
    webkitSpeechRecognition?: SpeechRecognitionConstructor;
  };
  const SpeechRecognitionClass =
    browser.SpeechRecognition ?? browser.webkitSpeechRecognition;

  if (!SpeechRecognitionClass) {
    onEnd();
    return () => {};
  }

  const recognition = new SpeechRecognitionClass();
  recognition.continuous = false;
  recognition.interimResults = true;

  recognition.onresult = (event) => {
    let transcript = "";
    for (let i = event.resultIndex; i < event.results.length; i++) {
      transcript += event.results[i][0].transcript;
    }
    onResult(transcript);
  };

  recognition.onend = () => {
    onEnd();
  };

  recognition.onerror = () => {
    onEnd();
  };

  recognition.start();

  return () => {
    recognition.stop();
  };
}
