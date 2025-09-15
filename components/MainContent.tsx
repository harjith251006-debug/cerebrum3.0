
import React, { useState } from 'react';
import SearchBar from './SearchBar';

const MainContent: React.FC = () => {
  const [isFocused, setIsFocused] = useState(false);

  const handleFocus = () => {
    setIsFocused(true);
  };

  const handleBlur = () => {
    setIsFocused(false);
  };

  return (
    <main className="flex-grow flex flex-col justify-center items-center px-4 text-center overflow-hidden">
      <div className={`transition-all duration-500 ease-in-out w-full ${isFocused ? '-translate-y-24 sm:-translate-y-32' : 'translate-y-0'}`}>
        <h1 className={`font-bold flex items-center justify-center tracking-tighter transition-all duration-500 ease-in-out ${isFocused ? 'text-4xl' : 'text-7xl sm:text-8xl md:text-9xl'}`}>
          <span className="text-white">Cerebrum</span>
          <span className="text-red-600 drop-shadow-[0_4px_3px_rgba(150,0,0,0.6)]">
            X
          </span>
        </h1>
        <p className={`mt-4 text-lg sm:text-xl text-gray-300 transition-opacity duration-300 ease-in-out ${isFocused ? 'opacity-0' : 'opacity-100'}`}>
          Justice. Simplified. Amplified.
        </p>
      </div>
      <SearchBar onFocus={handleFocus} onBlur={handleBlur} />
    </main>
  );
};

export default MainContent;
