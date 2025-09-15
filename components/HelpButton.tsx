
import React from 'react';
import { QuestionMarkIcon } from './Icons';

const HelpButton: React.FC = () => {
  return (
    <button
      aria-label="Help"
      className="fixed bottom-6 right-6 sm:bottom-8 sm:right-8 bg-white/10 backdrop-blur-sm rounded-full p-3 border border-white/20 shadow-lg hover:bg-white/20 transition-colors duration-300"
    >
      <QuestionMarkIcon className="w-6 h-6 text-white" />
    </button>
  );
};

export default HelpButton;
