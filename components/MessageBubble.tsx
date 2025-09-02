
import React from 'react';
import type { Message } from '../types';
import { Role } from '../types';
import { BotIcon, UserIcon } from './icons/Icons';

interface MessageBubbleProps {
  message: Message;
}

// A simple markdown-like parser to handle bold text and lists.
const SimpleMarkdownRenderer = ({ text }: { text: string }) => {
  const parts = text.split(/(\n\* |\*\*.*?\*\*)/g).filter(part => part);
  
  return (
    <div>
      {parts.map((part, index) => {
        if (part.startsWith('**') && part.endsWith('**')) {
          return <strong key={index}>{part.slice(2, -2)}</strong>;
        }
        if (part === '\n* ') {
          return <br key={index} />;
        }
        if(text.includes('\n* ')){
           const listItems = text.split('\n* ').slice(1);
           return (
            <ul className="list-disc list-inside space-y-1 mt-2">
                {listItems.map((item, i) => <li key={i}>{item}</li>)}
            </ul>
           )
        }
        return <span key={index}>{part}</span>;
      })}
    </div>
  );
};


export const MessageBubble: React.FC<MessageBubbleProps> = ({ message }) => {
  const isUser = message.role === Role.USER;

  return (
    <div className={`flex items-start gap-3 ${isUser ? 'flex-row-reverse' : 'flex-row'}`}>
      <div
        className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
          isUser ? 'bg-slate-600' : 'bg-indigo-500'
        }`}
      >
        {isUser ? <UserIcon /> : <BotIcon />}
      </div>
      <div
        className={`rounded-lg p-3 max-w-lg shadow-md ${
          isUser ? 'bg-indigo-800' : 'bg-slate-800'
        }`}
      >
        <div className="text-slate-200 whitespace-pre-wrap leading-relaxed">
           <SimpleMarkdownRenderer text={message.text} />
        </div>
      </div>
    </div>
  );
};
