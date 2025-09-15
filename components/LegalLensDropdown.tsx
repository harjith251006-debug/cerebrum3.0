import React, { useState, useRef, useEffect } from 'react';
import { ChevronDownIcon } from './Icons';

const LegalLensDropdown: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeLens, setActiveLens] = useState<'LegalLens' | 'PolicyLens'>('LegalLens');
  const dropdownRef = useRef<HTMLDivElement>(null);

  const toggleDropdown = () => setIsOpen(!isOpen);

  const selectLens = (lens: 'LegalLens' | 'PolicyLens') => {
    setActiveLens(lens);
    setIsOpen(false);
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <div className="relative" ref={dropdownRef}>
      <button onClick={toggleDropdown} className="flex items-center gap-3 text-white text-lg font-medium">
        <div className="w-8 h-8 bg-purple-400 rounded-full flex items-center justify-center ring-2 ring-purple-400/50">
          <div className="w-3 h-3 bg-white rounded-full"></div>
        </div>
        <span>{activeLens}</span>
        <ChevronDownIcon className={`w-5 h-5 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <div className="absolute top-full mt-3 w-48 bg-black/70 backdrop-blur-md rounded-xl shadow-2xl border border-white/10 p-2">
          <button
            onClick={() => selectLens('LegalLens')}
            className={`block w-full text-left px-4 py-2 rounded-lg transition-colors ${
              activeLens === 'LegalLens'
                ? 'bg-black/80 text-white font-semibold'
                : 'text-white/80 hover:bg-white/10'
            }`}
          >
            LegalLens
          </button>
          <button
            onClick={() => selectLens('PolicyLens')}
            className={`block w-full text-left px-4 py-2 rounded-lg transition-colors mt-1 ${
              activeLens === 'PolicyLens'
                ? 'bg-black/80 text-white font-semibold'
                : 'text-white/80 hover:bg-white/10'
            }`}
          >
            PolicyLens
          </button>
        </div>
      )}
    </div>
  );
};

export default LegalLensDropdown;
