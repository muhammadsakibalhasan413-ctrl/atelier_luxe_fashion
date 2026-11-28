import React, { useEffect, useRef } from 'react';
import { ArrowRight, Sparkles, Shield, Compass } from 'lucide-react';

interface HeroProps {
  onExplore: () => void;
  onStudio: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onExplore, onStudio }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);

    const particles: Array<{ x: number; y: number; size: number; speedY: number; opacity: number }> = [];

    for (let i = 0; i < 40; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: Math.random() * 2 + 1,
        speedY: Math.random() * 0.4 + 0.1,
        opacity: Math.random() * 0.5 + 0.1
      });
    }

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = '#e6c687';

      particles.forEach((p) => {
        ctx.globalAlpha = p.opacity;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();

        p.y -= p.speedY;
        if (p.y < 0) {
          p.y = height;
          p.x = Math.random() * width;
        }
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };

    window.addEventListener('resize', handleResize);
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <section className="hero">
      <canvas ref={canvasRef} className="hero-canvas" />

      <div className="container hero-content">
        <div className="eyebrow">
          <Sparkles />
          <span>AUTUMN / WINTER 2026 COLLECTION</span>
        </div>

        <h1 className="hero-title">
          Architectural Tailoring <br />
          <span>Defined by Precision & Elegance</span>
        </h1>

        <p className="hero-sub">
          Explore sustainable Italian cashmere, Mulberry silk tailoring, and modern silhouette design crafted for timeless modern luxury.
        </p>

        <div className="hero-actions">
          <button className="btn btn-primary" onClick={onExplore}>
            <span>Shop New Arrivals</span>
            <ArrowRight />
          </button>

          <button className="btn btn-secondary" onClick={onStudio}>
            <Compass />
            <span>Style Outfit Studio</span>
          </button>
        </div>
      </div>
    </section>
  );
};