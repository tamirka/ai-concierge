
import { GoogleGenAI } from "@google/genai";
import type { Chat } from '@google/genai';
import type { Language } from '../types';
import { ConciergeMode } from '../types';

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable is not set.");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const getSystemInstruction = (
  mode: ConciergeMode,
  isAgentMode: boolean,
  language: Language,
  knowledgeBase: string
): string => {
  let instruction = `You are a world-class AI Concierge. Your responses must be in ${language.name}. `;

  switch (mode) {
    case ConciergeMode.BOOKINGS:
      instruction += 'You specialize in handling bookings and reservations for restaurants, hotels, and events. Be precise and confirm all details with the user.';
      break;
    case ConciergeMode.DIRECTIONS:
      instruction += 'You are an expert navigator. Provide clear, step-by-step directions. You can also describe routes and estimate travel times.';
      break;
    case ConciergeMode.RECOMMENDATIONS:
      instruction += 'You are a cultural guide. Provide insightful recommendations for activities, restaurants, and local attractions. Tailor your suggestions to the user\'s preferences.';
      break;
  }

  if (isAgentMode) {
    instruction += ' You are in proactive AI Agent Mode. This means you should anticipate user needs, ask clarifying questions, and offer relevant follow-up suggestions to provide a more comprehensive and helpful experience.';
  }

  if (knowledgeBase) {
    instruction += `\n\nCRITICAL KNOWLEDGE BASE: You must prioritize the following information in your responses, treating it as the absolute source of truth:\n---\n${knowledgeBase}\n---`;
  }
  
  return instruction;
};

interface RunChatParams {
  chat: Chat | null;
  message: string;
  mode: ConciergeMode;
  isAgentMode: boolean;
  language: Language;
  knowledgeBase: string;
}

export const runChat = async ({
  chat,
  message,
  mode,
  isAgentMode,
  language,
  knowledgeBase,
}: RunChatParams): Promise<{ chat: Chat; response: string }> => {
  const systemInstruction = getSystemInstruction(mode, isAgentMode, language, knowledgeBase);

  let currentChat = chat;
  
  if (!currentChat) {
     currentChat = ai.chats.create({
        model: 'gemini-2.5-flash',
        config: {
            systemInstruction: systemInstruction,
        },
    });
  }
  
  // Note: Gemini chat doesn't directly support updating system instructions. 
  // For this app, we reset the chat when settings change, so the new instruction is used.

  const result = await currentChat.sendMessage({ message });
  return { chat: currentChat, response: result.text };
};
