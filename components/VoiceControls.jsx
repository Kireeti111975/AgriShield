'use client';

import { useState } from 'react';
import { Mic, MicOff } from 'lucide-react';

export default function VoiceControls({ onSpeechResult }) {
  const [isListening, setIsListening] = useState(false);

  const toggleListening = () => {
    if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
      alert('Speech recognition is not supported in this browser.');
      return;
    }

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognition = new SpeechRecognition();

    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.lang = 'en-US';

    if (!isListening) {
      setIsListening(true);
      recognition.start();

      recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        if (onSpeechResult) onSpeechResult(transcript);
        setIsListening(false);
      };

      recognition.onerror = () => setIsListening(false);
      recognition.onend = () => setIsListening(false);
    } else {
      setIsListening(false);
    }
  };

  return (
    <button
      onClick={toggleListening}
      className={`flex items-center gap-2 px-4 py-2 rounded-lg text-white font-medium text-sm transition ${
        isListening ? 'bg-red-600 animate-pulse' : 'bg-blue-600 hover:bg-blue-700'
      }`}
    >
      {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
      {isListening ? 'Listening...' : 'Voice Assistant'}
    </button>
  );
}