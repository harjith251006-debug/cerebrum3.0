import React, { useState, useRef, useEffect } from 'react';
import LegalLensDropdown from './LegalLensDropdown';
import AboutMeModal from './AboutMeModal';

const Header: React.FC = () => {
  const [isAboutOpen, setIsAboutOpen] = useState(false);
  const aboutRef = useRef<HTMLDivElement>(null);

  const toggleAbout = () => setIsAboutOpen(!isAboutOpen);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (aboutRef.current && !aboutRef.current.contains(event.target as Node)) {
        setIsAboutOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <header className="absolute top-0 left-0 right-0 p-6 sm:p-8 flex justify-between items-center z-20">
      <LegalLensDropdown />
      <div className="relative" ref={aboutRef}>
        <button
          onClick={toggleAbout}
          className="bg-[#a855f7] hover:bg-[#9333ea] text-white font-semibold py-2 px-6 rounded-full transition-colors duration-300 shadow-lg"
          aria-expanded={isAboutOpen}
          aria-haspopup="true"
        >
          About Me
        </button>
        <AboutMeModal isOpen={isAboutOpen} />
      </div>
    </header>
  );
};

export default Header;