
import React from 'react';
import type { Language } from '../types';
import { ConciergeMode } from '../types';
import { LANGUAGES } from '../constants';
import { FileUpIcon, GlobeIcon, LightbulbIcon, SettingsIcon } from './icons/Icons';

interface ControlPanelProps {
  mode: ConciergeMode;
  setMode: (mode: ConciergeMode) => void;
  isAgentMode: boolean;
  setIsAgentMode: (isAgent: boolean) => void;
  language: Language;
  setLanguage: (lang: Language) => void;
  setKnowledgeBase: (text: string) => void;
}

export const ControlPanel: React.FC<ControlPanelProps> = ({
  mode,
  setMode,
  isAgentMode,
  setIsAgentMode,
  language,
  setLanguage,
  setKnowledgeBase,
}) => {
  const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file && file.type === 'text/plain') {
      const text = await file.text();
      setKnowledgeBase(text);
      alert('Knowledge base updated!');
    } else if (file) {
      alert('Please upload a .txt file.');
    }
  };

  return (
    <aside className="w-80 bg-slate-950/80 backdrop-blur-lg border-r border-slate-800 p-6 flex flex-col space-y-8 overflow-y-auto">
      <div>
        <h2 className="text-sm font-semibold text-indigo-400 mb-3 uppercase flex items-center">
          <SettingsIcon />
          Concierge Mode
        </h2>
        <div className="space-y-2">
          {Object.values(ConciergeMode).map((m) => (
            <button
              key={m}
              onClick={() => setMode(m)}
              className={`w-full text-left px-4 py-2 rounded-md text-sm transition-all duration-200 ${
                mode === m
                  ? 'bg-indigo-600 text-white shadow-lg'
                  : 'bg-slate-800 hover:bg-slate-700 text-slate-300'
              }`}
            >
              {m}
            </button>
          ))}
        </div>
      </div>

      <div>
        <h2 className="text-sm font-semibold text-indigo-400 mb-3 uppercase flex items-center">
          <LightbulbIcon />
          AI Behavior
        </h2>
        <label
          htmlFor="agent-mode-toggle"
          className="flex items-center justify-between p-3 bg-slate-800 rounded-md cursor-pointer"
        >
          <span className="text-slate-300 text-sm">Proactive AI Agent</span>
          <div className="relative">
            <input
              id="agent-mode-toggle"
              type="checkbox"
              className="sr-only"
              checked={isAgentMode}
              onChange={(e) => setIsAgentMode(e.target.checked)}
            />
            <div className="block bg-slate-700 w-10 h-6 rounded-full"></div>
            <div
              className={`dot absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition-transform ${
                isAgentMode ? 'transform translate-x-full bg-indigo-400' : ''
              }`}
            ></div>
          </div>
        </label>
      </div>

      <div>
        <h2 className="text-sm font-semibold text-indigo-400 mb-3 uppercase flex items-center">
          <GlobeIcon />
          Language
        </h2>
        <select
          value={language.code}
          onChange={(e) => {
            const selectedLang = LANGUAGES.find((l) => l.code === e.target.value);
            if (selectedLang) setLanguage(selectedLang);
          }}
          className="w-full bg-slate-800 border-slate-700 text-white p-2 rounded-md text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
        >
          {LANGUAGES.map((lang) => (
            <option key={lang.code} value={lang.code}>
              {lang.name}
            </option>
          ))}
        </select>
      </div>

      <div>
        <h2 className="text-sm font-semibold text-indigo-400 mb-3 uppercase flex items-center">
          <FileUpIcon />
          Knowledge Base
        </h2>
        <label className="w-full text-center px-4 py-3 rounded-md text-sm transition-all duration-200 bg-slate-800 hover:bg-slate-700 text-slate-300 cursor-pointer block">
          Upload .txt File
          <input type="file" className="hidden" accept=".txt" onChange={handleFileChange} />
        </label>
        <p className="text-xs text-slate-500 mt-2">
          Upload a text file to provide the AI with specific context or information.
        </p>
      </div>
    </aside>
  );
};
