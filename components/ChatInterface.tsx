
import React, { useState, useRef, useEffect, useCallback } from 'react';
import type { Message, Language } from '../types';
import { Role } from '../types';
import { MessageBubble } from './MessageBubble';
import { LoadingIcon, MicIcon, SendIcon } from './icons/Icons';

// Web Speech API interfaces
declare global {
  interface Window {
    SpeechRecognition: any;
    webkitSpeechRecognition: any;

  }
}

interface ChatInterfaceProps {
  messages: Message[];
  isLoading: boolean;
  error: string | null;
  onSendMessage: (message: string) => void;
  language: Language;
}

export const ChatInterface: React.FC<ChatInterfaceProps> = ({
  messages,
  isLoading,
  error,
  onSendMessage,
  language,
}) => {
  const [input, setInput] = useState('');
  const [isListening, setIsListening] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const recognitionRef = useRef<any>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = () => {
    if (input.trim() && !isLoading) {
      onSendMessage(input);
      setInput('');
    }
  };
  
  const speak = useCallback((text: string) => {
    if ('speechSynthesis' in window) {
        const utterance = new SpeechSynthesisUtterance(text);
        const voices = window.speechSynthesis.getVoices();
        const selectedVoice = voices.find(v => v.name === language.voice) || voices.find(v => v.lang === language.code);
        
        if (selectedVoice) {
            utterance.voice = selectedVoice;
        }
        utterance.lang = language.code;
        window.speechSynthesis.speak(utterance);
    }
  }, [language]);

  useEffect(() => {
    const lastMessage = messages[messages.length - 1];
    if (lastMessage && lastMessage.role === Role.MODEL && !isLoading) {
        speak(lastMessage.text);
    }
  }, [messages, isLoading, speak]);

  const handleMicClick = () => {
    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
      return;
    }

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert("Your browser does not support Speech Recognition.");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = language.code;
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognitionRef.current = recognition;

    recognition.onstart = () => {
      setIsListening(true);
    };

    recognition.onresult = (event: any) => {
      const speechResult = event.results[0][0].transcript;
      setInput(speechResult);
      onSendMessage(speechResult);
    };

    recognition.onspeechend = () => {
      recognition.stop();
      setIsListening(false);
    };

    recognition.onerror = (event: any) => {
      console.error("Speech recognition error", event.error);
      setIsListening(false);
    };

    recognition.start();
  };

  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      <div className="flex-1 p-6 overflow-y-auto space-y-4">
        {messages.map((msg, index) => (
          <MessageBubble key={index} message={msg} />
        ))}
        {isLoading && (
          <div className="flex justify-start items-center space-x-3">
            <div className="w-10 h-10 rounded-full bg-indigo-500 flex items-center justify-center flex-shrink-0">
              <LoadingIcon/>
            </div>
            <div className="bg-slate-800 rounded-lg p-3 max-w-lg">
              <div className="animate-pulse flex space-x-2">
                <div className="rounded-full bg-slate-700 h-2 w-2"></div>
                <div className="rounded-full bg-slate-700 h-2 w-2"></div>
                <div className="rounded-full bg-slate-700 h-2 w-2"></div>
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {error && <div className="p-4 text-center text-red-400 bg-red-900/50">{error}</div>}

      <div className="border-t border-slate-700 p-4 bg-slate-800/60 backdrop-blur-sm">
        <div className="flex items-center bg-slate-900 rounded-lg overflow-hidden ring-1 ring-slate-700 focus-within:ring-2 focus-within:ring-indigo-500 transition-all duration-200">
          <textarea
            rows={1}
            className="w-full p-3 bg-transparent resize-none focus:outline-none text-slate-200 placeholder-slate-500 max-h-40"
            placeholder="Type your message or use the microphone..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                handleSend();
              }
            }}
            disabled={isLoading}
          />
          <button
            onClick={handleMicClick}
            className={`p-3 text-slate-400 hover:text-indigo-400 transition-colors ${isListening ? 'text-red-500 animate-pulse' : ''}`}
            disabled={isLoading}
          >
            <MicIcon />
          </button>
          <button
            onClick={handleSend}
            disabled={isLoading || !input.trim()}
            className="p-3 bg-indigo-600 text-white hover:bg-indigo-500 disabled:bg-slate-700 disabled:cursor-not-allowed transition-colors"
          >
            <SendIcon />
          </button>
        </div>
      </div>
    </div>
  );
};
