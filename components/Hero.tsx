import React from 'react';
import MagneticButton from './MagneticButton';
import CodeBlock from './CodeBlock';
import { ArrowUpRight, Github, Mail } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="relative w-full min-h-screen flex flex-col lg:flex-row items-center justify-center px-6 py-12 lg:px-20 gap-12 lg:gap-24">
      
      {/* Left Column: Typography & Actions */}
      <div className="flex-1 w-full max-w-xl flex flex-col items-start justify-center space-y-10 z-20">
        <div className="space-y-2 overflow-hidden">
          <div className="animate-slide-up" style={{ animationDelay: '0.6s', opacity: 0, animationFillMode: 'forwards' }}>
            <h2 className="text-sm font-mono text-neutral-500 tracking-widest uppercase mb-2">
              // Portfolio v3.0
            </h2>
          </div>
          <div className="overflow-hidden">
             <h1 className="text-7xl md:text-9xl font-extrabold tracking-tighter text-white leading-[0.9] animate-slide-up-reveal">
              ALEX<br/><span className="text-neutral-500">DEV</span>
            </h1>
          </div>
          <div className="animate-slide-up" style={{ animationDelay: '0.8s', opacity: 0, animationFillMode: 'forwards' }}>
             <p className="text-lg md:text-xl text-neutral-400 max-w-md mt-6 font-light leading-relaxed">
              Senior Frontend Engineer specialized in building high-performance, interactive digital experiences with <span className="text-white font-medium">React</span> & <span className="text-white font-medium">WebGL</span>.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-6 animate-slide-up" style={{ animationDelay: '1s', opacity: 0, animationFillMode: 'forwards' }}>
          <MagneticButton onClick={() => window.location.href = 'mailto:hello@alex.dev'}>
            <span className="flex items-center gap-2">
              <Mail size={16} />
              <span>Contact Me</span>
            </span>
          </MagneticButton>
          
          <MagneticButton variant="outline" onClick={() => window.open('https://github.com', '_blank')}>
            <span className="flex items-center gap-2">
              <Github size={16} />
              <span>Source Code</span>
              <ArrowUpRight size={14} className="opacity-50" />
            </span>
          </MagneticButton>
        </div>
      </div>

      {/* Right Column: 3D Code Block */}
      <div className="flex-1 w-full max-w-xl h-[500px] flex items-center justify-center perspective-1000">
         <CodeBlock />
      </div>

      <style>{`
        @keyframes slideUpReveal {
          from { transform: translateY(100%); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
        @keyframes slideUp {
          from { transform: translateY(20px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
        .animate-slide-up-reveal {
          animation: slideUpReveal 1s cubic-bezier(0.16, 1, 0.3, 1) forwards;
          animation-delay: 0.4s;
          opacity: 0; /* Start hidden */
        }
        .animate-slide-up {
          animation: slideUp 1s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
      `}</style>
    </section>
  );
};

export default Hero;