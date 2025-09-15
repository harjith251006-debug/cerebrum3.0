import React from 'react';

interface AboutMeModalProps {
  isOpen: boolean;
}

const AboutMeModal: React.FC<AboutMeModalProps> = ({ isOpen }) => {
  return (
    <div
      className={`absolute top-full right-0 mt-3 w-80 bg-black/70 backdrop-blur-md rounded-xl shadow-2xl border border-white/10 p-4 z-20 transition-all duration-300 ease-in-out transform ${
        isOpen
          ? 'opacity-100 translate-y-0'
          : 'opacity-0 -translate-y-2 pointer-events-none'
      }`}
      role="dialog"
      aria-labelledby="about-heading"
      aria-hidden={!isOpen}
    >
      <h2 id="about-heading" className="text-lg font-bold text-white mb-2">
        About CerebrumX
      </h2>
      <p className="text-gray-300 text-sm">
        An intelligent legal advisor that transforms complex policies and
        real-world situations into clear, practical solutions — empowering you
        with knowledge, not confusion.
      </p>
    </div>
  );
};

export default AboutMeModal;
