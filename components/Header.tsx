import React from 'react';
import MagneticButton from './MagneticButton';

const Header: React.FC = () => {
  const navItems = ['Home', 'Work', 'About', 'Contact'];

  return (
    <header className="fixed top-0 left-0 w-full z-40 px-6 py-6 flex justify-between items-center border-b border-white/5 bg-[#050505]/80 backdrop-blur-md transition-all duration-500">
      <div className="flex items-center gap-2 group cursor-pointer">
        <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center text-black font-bold font-mono text-xs group-hover:scale-90 transition-transform duration-300">
          AD
        </div>
        <span className="font-mono text-sm tracking-widest text-neutral-400 group-hover:text-white transition-colors">
          ALEX_DEV
        </span>
      </div>

      <nav className="hidden md:flex items-center gap-8">
        {navItems.map((item) => (
          <a 
            key={item} 
            href={`#${item.toLowerCase()}`}
            className="text-sm font-medium text-neutral-400 hover:text-white transition-colors tracking-wide uppercase relative group"
          >
            {item}
            <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-white transition-all duration-300 group-hover:w-full" />
          </a>
        ))}
      </nav>

      <div className="md:hidden">
        <MagneticButton variant="outline">
            <span className="text-xs">Menu</span>
        </MagneticButton>
      </div>
    </header>
  );
};

export default Header;