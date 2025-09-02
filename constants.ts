
import type { Language, Message } from './types';
import { Role } from './types';

export const LANGUAGES: Language[] = [
  { code: 'en-US', name: 'English (US)', voice: 'Google US English' },
  { code: 'es-ES', name: 'Español (España)', voice: 'Google español' },
  { code: 'fr-FR', name: 'Français', voice: 'Google français' },
  { code: 'de-DE', name: 'Deutsch', voice: 'Google Deutsch' },
  { code: 'ja-JP', name: '日本語', voice: 'Google 日本語' },
  { code: 'ko-KR', name: '한국어', voice: 'Google 한국의' },
];

export const INITIAL_MESSAGE: Message = {
  role: Role.MODEL,
  text: 'Hello! I am your AI Concierge. How can I assist you today? You can select a mode on the left, or just start chatting.',
};
