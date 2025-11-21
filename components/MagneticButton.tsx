import React, { useRef, useState } from 'react';

interface MagneticButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'outline';
  onClick?: () => void;
}

const MagneticButton: React.FC<MagneticButtonProps> = ({ 
  children, 
  variant = 'primary', 
  onClick 
}) => {
  const btnRef = useRef<HTMLButtonElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!btnRef.current) return;
    const { clientX, clientY } = e;
    const { left, top, width, height } = btnRef.current.getBoundingClientRect();
    
    const x = (clientX - (left + width / 2)) * 0.35; // Magnetic strength
    const y = (clientY - (top + height / 2)) * 0.35;
    
    setPosition({ x, y });
  };

  const handleMouseLeave = () => {
    setPosition({ x: 0, y: 0 });
  };

  const baseStyles = "relative px-8 py-4 rounded-full text-sm font-medium tracking-wide uppercase transition-colors duration-300 ease-out flex items-center justify-center";
  const variants = {
    primary: "bg-white text-black hover:bg-neutral-200 border border-transparent",
    outline: "bg-transparent text-white border border-white/20 hover:bg-white/5 backdrop-blur-sm"
  };

  return (
    <button
      ref={btnRef}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `translate(${position.x}px, ${position.y}px)`,
        transition: 'transform 0.1s ease-out, background-color 0.3s'
      }}
      className={`${baseStyles} ${variants[variant]} group overflow-hidden`}
    >
      <div className="relative z-10">
        {children}
      </div>
      {/* Hover Glow */}
      {variant === 'outline' && (
        <div className="absolute inset-0 rounded-full bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-md" />
      )}
    </button>
  );
};

export default MagneticButton;