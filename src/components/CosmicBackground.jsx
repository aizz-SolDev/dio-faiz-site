import { useEffect, useRef } from 'react';

export default function CosmicBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let animationId = 0;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const starCount = Math.min(110, Math.floor((width * height) / 14000));
    const stars = Array.from({ length: starCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: Math.random() * 1.4 + 0.3,
      alpha: Math.random() * 0.65 + 0.2,
      speed: Math.random() * 0.16 + 0.04,
      tint: Math.random() > 0.7 ? '#2DD4BF' : Math.random() > 0.35 ? '#10B981' : '#ECFDF5',
    }));

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);
      for (const star of stars) {
        if (!reducedMotion) {
          star.y -= star.speed;
          if (star.y < -4) {
            star.y = height + 4;
            star.x = Math.random() * width;
          }
        }
        ctx.globalAlpha = star.alpha;
        ctx.fillStyle = star.tint;
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      if (!reducedMotion) {
        animationId = window.requestAnimationFrame(drawFrame);
      }
    };

    window.addEventListener('resize', handleResize);
    drawFrame();

    return () => {
      window.removeEventListener('resize', handleResize);
      if (animationId) window.cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#030A07]"
    >
      <div
        className="aurora-glow absolute -top-40 -left-32 h-[520px] w-[520px] rounded-full opacity-25 blur-[130px]"
        style={{ background: 'radial-gradient(circle, #10B981 0%, transparent 70%)' }}
      />
      <div
        className="aurora-glow absolute top-1/3 -right-40 h-[560px] w-[560px] rounded-full opacity-20 blur-[140px]"
        style={{
          background: 'radial-gradient(circle, #2DD4BF 0%, transparent 70%)',
          animationDelay: '-5s',
        }}
      />
      <div
        className="aurora-glow absolute -bottom-48 left-1/4 h-[460px] w-[640px] rounded-full opacity-20 blur-[140px]"
        style={{
          background: 'radial-gradient(circle, #059669 0%, transparent 72%)',
          animationDelay: '-9s',
        }}
      />
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
    </div>
  );
}
