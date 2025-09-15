
import React from 'react';
import Header from './components/Header';
import MainContent from './components/MainContent';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#1e1b4b] bg-[radial-gradient(ellipse_at_center,_#581c87_0%,_#1e1b4b_80%)] text-white font-sans flex flex-col antialiased">
      <Header />
      <MainContent />
    </div>
  );
};

export default App;