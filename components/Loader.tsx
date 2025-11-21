import React, { useState, useEffect } from 'react';

interface LoaderProps {
  onComplete: () => void;
}

const Loader: React.FC<LoaderProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const duration = 2000; // 2 seconds loading
    const interval = 20;
    const steps = duration / interval;
    const increment = 100 / steps;

    const timer = setInterval(() => {
      setProgress((prev) => {
        const next = prev + increment;
        if (next >= 100) {
          clearInterval(timer);
          setTimeout(() => {
            setIsVisible(false);
            setTimeout(onComplete, 600); // Wait for slide up animation
          }, 200);
          return 100;
        }
        return next;
      });
    }, interval);

    return () => clearInterval(timer);
  }, [onComplete]);

  if (!isVisible) return null;

  return (
    <div className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#050505] transition-transform duration-700 ease-expo-out ${progress === 100 ? '-translate-y-full' : 'translate-y-0'}`}>
      <div className="w-64">
        <div className="flex justify-between text-xs font-mono text-neutral-500 mb-2 uppercase tracking-widest">
          <span>System Boot</span>
          <span>{Math.floor(progress)}%</span>
        </div>
        <div className="h-[1px] w-full bg-neutral-800 relative overflow-hidden">
          <div 
            className="absolute top-0 left-0 h-full bg-white transition-all duration-100 ease-linear"
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className="mt-4 text-[10px] font-mono text-neutral-700 tracking-tighter">
          INITIALIZING KERNEL...<br/>
          LOADING MODULES...<br/>
          {progress > 50 && <span>ESTABLISHING SECURE CONNECTION...</span>}
        </div>
      </div>
    </div>
  );
};

export default Loader;