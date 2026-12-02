import { useEffect, useRef } from 'react';

export default function PetalCanvas({ celebrationTrigger = 0 }) {
  const canvasRef = useRef(null);
  const burstsRef = useRef([]);

  useEffect(() => {
    if (celebrationTrigger > 0) {
      const w = window.innerWidth;
      const h = window.innerHeight;
      for (let i = 0; i < 65; i += 1) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 2.5 + Math.random() * 6.5;
        burstsRef.current.push({
          x: w / 2,
          y: h * 0.65,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 3.5,
          size: 7 + Math.random() * 10,
          alpha: 1,
          color: i % 3 === 0 ? '#f2cf97' : i % 2 === 0 ? '#ff6b8b' : '#f7c5d3',
          rot: Math.random() * Math.PI
        });
      }
    }
  }, [celebrationTrigger]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    let rafId = null;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const petals = Array.from({ length: 28 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      size: 6 + Math.random() * 9,
      speedY: 0.35 + Math.random() * 0.75,
      speedX: -0.35 + Math.random() * 0.7,
      rot: Math.random() * Math.PI * 2,
      rotSpeed: (Math.random() - 0.5) * 0.02,
      opacity: 0.16 + Math.random() * 0.28,
      isGold: Math.random() > 0.72
    }));

    const drawHeart = (x, y, size, color, alpha, rot) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rot);
      ctx.globalAlpha = Math.max(0, alpha);
      ctx.fillStyle = color;
      ctx.beginPath();
      const s = size * 0.55;
      ctx.moveTo(0, s * 0.35);
      ctx.bezierCurveTo(-s, -s * 0.4, -s * 1.4, s * 0.75, 0, s * 1.45);
      ctx.bezierCurveTo(s * 1.4, s * 0.75, s, -s * 0.4, 0, s * 0.35);
      ctx.fill();
      ctx.restore();
    };

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (const p of petals) {
        p.y += p.speedY;
        p.x += p.speedX + Math.sin(p.y * 0.01) * 0.3;
        p.rot += p.rotSpeed;
        if (p.y > canvas.height + 20) {
          p.y = -20;
          p.x = Math.random() * canvas.width;
        }

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.globalAlpha = p.opacity;
        ctx.fillStyle = p.isGold ? '#f2cf97' : '#f28ca6';
        ctx.beginPath();
        ctx.ellipse(0, 0, p.size, p.size * 0.58, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      burstsRef.current = burstsRef.current.filter((b) => b.alpha > 0.02);
      for (const b of burstsRef.current) {
        b.x += b.vx;
        b.y += b.vy;
        b.vy += 0.12;
        b.alpha -= 0.011;
        b.rot += 0.04;
        drawHeart(b.x, b.y, b.size, b.color, b.alpha, b.rot);
      }

      rafId = window.requestAnimationFrame(render);
    };

    render();
    return () => {
      window.removeEventListener('resize', resize);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return <canvas ref={canvasRef} className="petal-canvas" aria-hidden="true" />;
}
