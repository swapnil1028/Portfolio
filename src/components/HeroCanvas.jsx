import { useEffect, useRef } from 'react';

export default function HeroCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    let animationFrameId;
    let width = 0;
    let height = 0;
    const mouse = { x: -9999, y: -9999, active: false };

    const SPACING = 38;
    let points = [];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      points = [];
      const cols = Math.ceil(width / SPACING) + 1;
      const rows = Math.ceil(height / SPACING) + 1;
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const baseX = c * SPACING;
          const baseY = r * SPACING;
          points.push({
            baseX,
            baseY,
            x: baseX,
            y: baseY,
            phase: (c * 0.35 + r * 0.25) % (Math.PI * 2),
          });
        }
      }
    };

    const draw = (time) => {
      ctx.clearRect(0, 0, width, height);
      const t = time * 0.0008;

      for (let i = 0; i < points.length; i++) {
        const p = points[i];
        const waveX = prefersReducedMotion ? 0 : Math.sin(t + p.phase) * 2.2;
        const waveY = prefersReducedMotion ? 0 : Math.cos(t * 0.9 + p.phase) * 2.2;

        let targetX = p.baseX + waveX;
        let targetY = p.baseY + waveY;

        let proximity = 0;
        if (mouse.active && !prefersReducedMotion) {
          const dx = targetX - mouse.x;
          const dy = targetY - mouse.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const radius = 160;
          if (dist < radius && dist > 0.001) {
            proximity = 1 - dist / radius;
            const push = proximity * 14;
            targetX += (dx / dist) * push;
            targetY += (dy / dist) * push;
          }
        }

        p.x += (targetX - p.x) * 0.14;
        p.y += (targetY - p.y) * 0.14;

        ctx.beginPath();
        const r = 1.15 + proximity * 1.6;
        ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
        if (proximity > 0.18) {
          ctx.fillStyle = `rgba(217, 78, 40, ${0.25 + proximity * 0.65})`;
        } else {
          ctx.fillStyle = 'rgba(20, 20, 19, 0.16)';
        }
        ctx.fill();
      }

      if (!prefersReducedMotion) {
        animationFrameId = requestAnimationFrame(draw);
      }
    };

    const onMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
      mouse.active = true;
    };

    const onMouseLeave = () => {
      mouse.active = false;
    };

    resize();
    if (prefersReducedMotion) {
      draw(0);
    } else {
      animationFrameId = requestAnimationFrame(draw);
    }

    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseleave', onMouseLeave);

    return () => {
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseleave', onMouseLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 w-full h-full pointer-events-none opacity-85"
    />
  );
}
