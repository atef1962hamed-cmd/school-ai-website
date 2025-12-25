
import React from 'react';
import { Language } from '../types';

interface Props {
  current: Language;
  onToggle: (lang: Language) => void;
}

export const LanguageToggle: React.FC<Props> = ({ current, onToggle }) => {
  return (
    <button 
      onClick={() => onToggle(current === 'en' ? 'ar' : 'en')}
      className="px-4 py-2 rounded-full font-bold bg-brand-yellow text-gray-800 hover:bg-brand-pink hover:text-white transition-all transform hover:scale-110 shadow-lg"
    >
      {current === 'en' ? 'العربية' : 'English'}
    </button>
  );
};
