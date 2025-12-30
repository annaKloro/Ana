
import React, { useEffect, useRef, useState } from 'react';
import { WaveType } from '../types';

interface WaveSimulationProps {
  type: WaveType;
  amplitude: number;
  frequency: number;
}

const WaveSimulation: React.FC<WaveSimulationProps> = ({ type, amplitude, frequency }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [time, setTime] = useState(0);

  useEffect(() => {
    let animationFrameId: number;

    const render = () => {
      setTime(prev => prev + 0.05 * frequency);
      animationFrameId = requestAnimationFrame(render);
    };

    render();
    return () => cancelAnimationFrame(animationFrameId);
  }, [frequency]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = canvas.width;
    const height = canvas.height;
    const rows = 15;
    const cols = 25;
    const spacingX = width / cols;
    const spacingY = height / rows;

    ctx.clearRect(0, 0, width, height);

    // Draw background grid
    ctx.strokeStyle = '#1e293b';
    ctx.lineWidth = 1;
    for (let i = 0; i <= cols; i++) {
      ctx.beginPath();
      ctx.moveTo(i * spacingX, 0);
      ctx.lineTo(i * spacingX, height);
      ctx.stroke();
    }
    for (let j = 0; j <= rows; j++) {
      ctx.beginPath();
      ctx.moveTo(0, j * spacingY);
      ctx.lineTo(width, j * spacingY);
      ctx.stroke();
    }

    // Draw particles
    ctx.fillStyle = '#ef4444';
    for (let r = 1; r < rows; r++) {
      for (let c = 1; c < cols; c++) {
        let x = c * spacingX;
        let y = r * spacingY;

        switch (type) {
          case WaveType.P_WAVE:
            // Longitudinal: compression/rarefaction along X
            x += Math.sin(c * 0.5 - time) * (amplitude * 15);
            break;
          case WaveType.S_WAVE:
            // Transverse: movement along Y
            y += Math.sin(c * 0.5 - time) * (amplitude * 15);
            break;
          case WaveType.RAYLEIGH:
            // Elliptical motion
            x += Math.cos(c * 0.5 - time) * (amplitude * 10);
            y += Math.sin(c * 0.5 - time) * (amplitude * 15);
            break;
          case WaveType.LOVE:
            // Side-to-side transverse (perspective)
            x += Math.sin(c * 0.5 - time) * (amplitude * 5);
            y += Math.sin(c * 0.5 - time) * (amplitude * 5);
            break;
        }

        ctx.beginPath();
        ctx.arc(x, y, 3, 0, Math.PI * 2);
        ctx.fill();
        
        // Add a glow effect to particles
        ctx.shadowBlur = 8;
        ctx.shadowColor = '#ef4444';
      }
    }
  }, [time, amplitude, type]);

  return (
    <div className="relative w-full aspect-video bg-slate-900 rounded-xl overflow-hidden border border-slate-700 shadow-2xl">
      <canvas
        ref={canvasRef}
        width={800}
        height={450}
        className="w-full h-full wave-canvas"
      />
      <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full text-xs font-mono text-amber-400 border border-amber-400/30">
        MODO: {type.replace('_', ' ')}
      </div>
    </div>
  );
};

export default WaveSimulation;
