import React, { useState, useRef, useEffect } from 'react';
import ScrambleText from './ScrambleText';
import SineWave from './SineWave';

const CodeBlock: React.FC = () => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [rotation, setRotation] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!cardRef.current) return;
      
      const { innerWidth, innerHeight } = window;
      const x = (e.clientX - innerWidth / 2) / (innerWidth / 2); // -1 to 1
      const y = (e.clientY - innerHeight / 2) / (innerHeight / 2); // -1 to 1

      // Gentle tilt limit
      setRotation({
        x: -y * 5, 
        y: x * 5
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const profileData = {
    name: "Alex Dev",
    role: "Frontend Engineer",
    stack: ["React", "Three.js", "WebGL"],
    loc: "San Francisco",
    status: "Available"
  };

  return (
    <div 
      className="relative w-full max-w-md aspect-[4/5] lg:aspect-square animate-slide-up"
      style={{ animationDelay: '1.2s', opacity: 0, animationFillMode: 'forwards' }}
    >
      <div
        ref={cardRef}
        className="w-full h-full bg-[#0A0A0A] border border-white/10 rounded-xl shadow-2xl overflow-hidden relative transition-transform duration-100 ease-out group flex flex-col"
        style={{
          transform: `perspective(1000px) rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)`,
          boxShadow: '0 40px 80px -20px rgba(0, 0, 0, 0.8)'
        }}
        onMouseEnter={() => setIsHovering(true)}
        onMouseLeave={() => setIsHovering(false)}
      >
        {/* Header */}
        <div className="h-12 shrink-0 border-b border-white/5 flex items-center px-5 justify-between bg-white/[0.02]">
          <div className="flex gap-2 opacity-50 group-hover:opacity-100 transition-opacity">
            <div className="w-3 h-3 rounded-full bg-red-500/20" />
            <div className="w-3 h-3 rounded-full bg-yellow-500/20" />
            <div className="w-3 h-3 rounded-full bg-green-500/20" />
          </div>
          <div className="text-[10px] font-mono text-neutral-500 tracking-wider uppercase">~/user/profile.json</div>
        </div>

        {/* Content - Flexible Space */}
        <div className="flex-1 p-6 sm:p-8 font-mono text-sm leading-loose relative overflow-hidden select-none flex flex-col justify-center">
            <div className="text-neutral-600 mb-2">{"{"}</div>
            
            <div className="pl-4 space-y-2">
                <div className="flex">
                    <span className="text-violet-400 mr-3">"name":</span>
                    <span className="text-emerald-400 font-medium">"<ScrambleText text={profileData.name} />"</span>
                    <span className="text-neutral-500">,</span>
                </div>
                <div className="flex">
                    <span className="text-violet-400 mr-3">"role":</span>
                    <span className="text-emerald-400">"<ScrambleText text={profileData.role} />"</span>
                    <span className="text-neutral-500">,</span>
                </div>
                <div>
                    <span className="text-violet-400 mr-3">"stack":</span>
                    <span className="text-amber-400">[</span>
                    <div className="pl-4 flex flex-col">
                        {profileData.stack.map((item, i) => (
                             <span key={i}>
                                <span className="text-emerald-400">"<ScrambleText text={item} />"</span>
                                {i < profileData.stack.length - 1 && <span className="text-neutral-500">,</span>}
                             </span>
                        ))}
                    </div>
                    <span className="text-amber-400">],</span>
                </div>
                <div className="flex">
                    <span className="text-violet-400 mr-3">"loc":</span>
                    <span className="text-emerald-400">"<ScrambleText text={profileData.loc} />"</span>
                    <span className="text-neutral-500">,</span>
                </div>
                 <div className="flex">
                    <span className="text-violet-400 mr-3">"status":</span>
                    <span className="text-emerald-400 relative">
                      "<ScrambleText text={profileData.status} />"
                      <span className="absolute -right-3 top-1 w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" />
                    </span>
                </div>
            </div>

            <div className="text-neutral-600 mt-2">{"}"}</div>
        </div>

        {/* Footer / Output Section */}
        <div className="h-20 shrink-0 bg-[#080808] border-t border-white/5 relative flex flex-col justify-end pb-2">
             
             {/* Visualizer Background */}
             <div className="absolute inset-0 opacity-20">
                 <SineWave />
             </div>

             {/* Info Row */}
             <div className="relative z-10 flex justify-between items-end px-5 mb-2">
                <div className="flex flex-col gap-1">
                  <span className="text-[9px] text-neutral-600 font-mono uppercase tracking-wider">Status</span>
                  <span className="text-[10px] text-emerald-500 font-mono">COMPILING...</span>
                </div>
                <div className="font-mono text-[10px] text-neutral-500 tracking-tight">
                  00:00:12 / 00:04:00
                </div>
             </div>

             {/* Seeking Bar */}
             <div className="relative w-full h-[2px] bg-white/5">
                <div className="absolute top-0 left-0 h-full bg-emerald-500/50 w-1/3 animate-[scan_4s_linear_infinite] shadow-[0_0_10px_rgba(16,185,129,0.5)]" />
             </div>
        </div>

        {/* Overlay Effects */}
        <div className="scanline pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-b from-white/[0.02] to-transparent pointer-events-none" />
        
        <style>{`
          @keyframes scan {
            0% { left: -33%; }
            100% { left: 100%; }
          }
        `}</style>
      </div>
    </div>
  );
};

export default CodeBlock;