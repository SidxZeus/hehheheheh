import React, { useState, useEffect } from 'react';
import Loader from './components/Loader';
import Hero from './components/Hero';
import Background from './components/Background';
import Header from './components/Header';

const App: React.FC = () => {
  const [isLoading, setIsLoading] = useState(true);

  const handleLoadComplete = () => {
    setIsLoading(false);
  };

  return (
    <div className="relative min-h-screen w-full overflow-hidden selection:bg-white/20 bg-[#050505]">
      <Background />
      
      {/* Navigation */}
      <div className={`transition-opacity duration-1000 delay-500 ${isLoading ? 'opacity-0' : 'opacity-100'}`}>
        <Header />
      </div>
      
      {/* Main Content */}
      <main className={`relative z-10 transition-opacity duration-1000 ease-out ${isLoading ? 'opacity-0' : 'opacity-100'}`}>
        {!isLoading && <Hero />}
      </main>

      {/* Loader Overlay */}
      <Loader onComplete={handleLoadComplete} />
      
      {/* Global Noise Overlay */}
      <div className="noise-overlay" />
    </div>
  );
};

export default App;