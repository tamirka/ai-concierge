
import React, { useState, useCallback, useRef, useEffect } from 'react';
import type { Message, Language } from './types';
import { ConciergeMode, Role } from './types';
import { LANGUAGES, INITIAL_MESSAGE } from './constants';
import { ControlPanel } from './components/ControlPanel';
import { ChatInterface } from './components/ChatInterface';
import { LandingPage } from './components/LandingPage';
import { runChat } from './services/geminiService';
import type { Chat } from '@google/genai';

const App: React.FC = () => {
  const [appEntered, setAppEntered] = useState<boolean>(false);
  const [messages, setMessages] = useState<Message[]>([INITIAL_MESSAGE]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  // Settings state
  const [mode, setMode] = useState<ConciergeMode>(ConciergeMode.RECOMMENDATIONS);
  const [isAgentMode, setIsAgentMode] = useState<boolean>(true);
  const [language, setLanguage] = useState<Language>(LANGUAGES[0]);
  const [knowledgeBase, setKnowledgeBase] = useState<string>('');
  
  const chatRef = useRef<Chat | null>(null);

  const handleSendMessage = useCallback(async (newMessage: string) => {
    if (!newMessage.trim()) return;

    setIsLoading(true);
    setError(null);
    const userMessage: Message = { role: Role.USER, text: newMessage };
    setMessages(prev => [...prev, userMessage]);

    try {
      const { chat, response } = await runChat({
        chat: chatRef.current,
        message: newMessage,
        mode,
        isAgentMode,
        language,
        knowledgeBase,
      });
      
      chatRef.current = chat;
      
      const modelResponse: Message = { role: Role.MODEL, text: response };
      setMessages(prev => [...prev, modelResponse]);

    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred.';
      setError(`Error communicating with AI: ${errorMessage}`);
      const errorResponse: Message = { role: Role.MODEL, text: `Sorry, I encountered an error. ${errorMessage}` };
      setMessages(prev => [...prev, errorResponse]);
    } finally {
      setIsLoading(false);
    }
  }, [mode, isAgentMode, language, knowledgeBase]);

  // Reset chat session if settings change
  useEffect(() => {
    chatRef.current = null;
    setMessages([INITIAL_MESSAGE]);
  }, [mode, isAgentMode, language, knowledgeBase]);

  if (!appEntered) {
    return <LandingPage onEnter={() => setAppEntered(true)} />;
  }

  return (
    <div className="flex h-screen w-full bg-slate-900 text-slate-100 font-sans">
      <ControlPanel
        mode={mode}
        setMode={setMode}
        isAgentMode={isAgentMode}
        setIsAgentMode={setIsAgentMode}
        language={language}
        setLanguage={setLanguage}
        setKnowledgeBase={setKnowledgeBase}
      />
      <main className="flex-1 flex flex-col h-screen">
        <header className="bg-slate-800/50 backdrop-blur-sm border-b border-slate-700 p-4 flex items-center justify-between shadow-md">
          <h1 className="text-xl font-bold text-indigo-400">AI Concierge</h1>
          <div className="text-sm text-slate-400">{mode}</div>
        </header>
        <ChatInterface
          messages={messages}
          isLoading={isLoading}
          error={error}
          onSendMessage={handleSendMessage}
          language={language}
        />
      </main>
    </div>
  );
};

export default App;
