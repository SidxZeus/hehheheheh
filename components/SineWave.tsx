import React, { useRef, useEffect } from 'react';

const SineWave: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let time = 0;

    const resize = () => {
      const parent = canvas.parentElement;
      if (parent) {
          canvas.width = parent.clientWidth;
          canvas.height = parent.clientHeight;
      }
    };

    window.addEventListener('resize', resize);
    resize();

    const render = () => {
      time += 0.05;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      ctx.beginPath();
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.5)'; // Monochrome white/gray
      ctx.lineWidth = 1.5;
      
      const width = canvas.width;
      const height = canvas.height;
      const center = height / 2;
      
      for (let x = 0; x < width; x++) {
        // Complex wave composition
        const y = center + 
                 Math.sin(x * 0.05 + time) * 10 + 
                 Math.sin(x * 0.1 - time * 0.5) * 5;
        
        if (x === 0) {
            ctx.moveTo(x, y);
        } else {
            ctx.lineTo(x, y);
        }
      }
      
      ctx.stroke();
      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return <canvas ref={canvasRef} className="w-full h-full" />;
};

export default SineWave;