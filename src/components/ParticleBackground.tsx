import React, { useEffect, useRef } from 'react';

interface FallingStar {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  phase: number;
  twinkleSpeed: number;
  isSilver: boolean;
  isSparkle: boolean;
}

interface ShiningMeteor {
  x: number;
  y: number;
  vx: number;
  vy: number;
  length: number;
  alpha: number;
  width: number;
  hue: 'cyan' | 'silver';
}

/**
 * Full-viewport fixed canvas rendering crisp cascading falling stars,
 * shimmering diamond sparkles, and luminous downward meteor beams in
 * Electric Sapphire, Ice-Cyan, and Metallic Silver.
 */
export const ParticleBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId = 0;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const starCount = Math.min(125, Math.max(65, Math.floor((width * height) / 12000)));
    const stars: FallingStar[] = Array.from({ length: starCount }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.22,
      vy: Math.random() * 1.15 + 0.42, // clearly coming down
      radius: Math.random() * 2.2 + 0.9,
      alpha: Math.random() * 0.6 + 0.32,
      phase: Math.random() * Math.PI * 2,
      twinkleSpeed: Math.random() * 0.06 + 0.025,
      isSilver: i % 3 === 0,
      isSparkle: i % 7 === 0,
    }));

    const meteorCount = Math.min(22, Math.max(12, Math.floor(width / 80)));
    const createMeteor = (startAbove = false): ShiningMeteor => ({
      x: Math.random() * width,
      y: startAbove ? -Math.random() * height * 0.5 - 30 : Math.random() * height,
      vx: (Math.random() - 0.5) * 0.35,
      vy: Math.random() * 3.2 + 2.6, // smooth, shimmering downward streak
      length: Math.random() * 95 + 65,
      alpha: Math.random() * 0.45 + 0.45,
      width: Math.random() * 1.6 + 1.1,
      hue: Math.random() > 0.35 ? 'cyan' : 'silver',
    });

    const meteors: ShiningMeteor[] = Array.from({ length: meteorCount }, () =>
      createMeteor(false)
    );

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    let tick = 0;
    const render = () => {
      tick += 1;
      ctx.clearRect(0, 0, width, height);

      // 1. Cascading luminous beams / shining meteors coming down from the top
      for (let i = 0; i < meteors.length; i += 1) {
        const m = meteors[i];
        m.x += m.vx;
        m.y += m.vy;

        if (m.y - m.length > height + 30) {
          meteors[i] = createMeteor(true);
          continue;
        }

        const tailX = m.x - m.vx * (m.length / m.vy);
        const tailY = m.y - m.length;
        const grad = ctx.createLinearGradient(tailX, tailY, m.x, m.y);
        if (m.hue === 'cyan') {
          grad.addColorStop(0, 'rgba(14, 165, 233, 0)');
          grad.addColorStop(0.55, `rgba(56, 189, 248, ${m.alpha * 0.55})`);
          grad.addColorStop(1, `rgba(224, 242, 254, ${Math.min(1, m.alpha + 0.25)})`);
        } else {
          grad.addColorStop(0, 'rgba(226, 232, 240, 0)');
          grad.addColorStop(0.55, `rgba(226, 232, 240, ${m.alpha * 0.5})`);
          grad.addColorStop(1, `rgba(255, 255, 255, ${Math.min(1, m.alpha + 0.25)})`);
        }

        ctx.beginPath();
        ctx.strokeStyle = grad;
        ctx.lineWidth = m.width;
        ctx.lineCap = 'round';
        ctx.moveTo(tailX, tailY);
        ctx.lineTo(m.x, m.y);
        ctx.stroke();

        // Bright shining star head with subtle cross flare
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.width * 1.45, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${Math.min(1, m.alpha + 0.3)})`;
        ctx.shadowColor = m.hue === 'cyan' ? 'rgba(56, 189, 248, 0.95)' : 'rgba(226, 232, 240, 0.95)';
        ctx.shadowBlur = 14;
        ctx.fill();
        ctx.shadowBlur = 0;

        // Cross-flare gleam on the tip
        const flareSize = m.width * 4.2;
        ctx.strokeStyle = `rgba(224, 242, 254, ${m.alpha * 0.7})`;
        ctx.lineWidth = 0.8;
        ctx.beginPath();
        ctx.moveTo(m.x - flareSize, m.y);
        ctx.lineTo(m.x + flareSize, m.y);
        ctx.moveTo(m.x, m.y - flareSize);
        ctx.lineTo(m.x, m.y + flareSize);
        ctx.stroke();
      }

      // 2. Twinkling falling starlight particles & diamond glints
      for (const p of stars) {
        p.x += p.vx;
        p.y += p.vy;

        if (p.y > height + 20) {
          p.y = -15;
          p.x = Math.random() * width;
        }
        if (p.x < -20) p.x = width + 20;
        if (p.x > width + 20) p.x = -20;

        const twinkle = 0.4 + 0.6 * Math.sin(tick * p.twinkleSpeed + p.phase);
        const currentAlpha = p.alpha * twinkle;

        if (p.isSparkle) {
          const s = p.radius * 3.1 * (0.7 + 0.4 * twinkle);
          ctx.strokeStyle = p.isSilver
            ? `rgba(241, 245, 249, ${currentAlpha})`
            : `rgba(125, 211, 252, ${currentAlpha})`;
          ctx.lineWidth = 1.1;
          ctx.shadowColor = 'rgba(56, 189, 248, 0.9)';
          ctx.shadowBlur = 10;
          ctx.beginPath();
          ctx.moveTo(p.x - s, p.y);
          ctx.lineTo(p.x + s, p.y);
          ctx.moveTo(p.x, p.y - s);
          ctx.lineTo(p.x, p.y + s);
          ctx.stroke();
          ctx.shadowBlur = 0;
        } else {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
          ctx.fillStyle = p.isSilver
            ? `rgba(241, 245, 249, ${currentAlpha})`
            : `rgba(56, 189, 248, ${currentAlpha})`;
          ctx.shadowColor = p.isSilver
            ? 'rgba(226, 232, 240, 0.85)'
            : 'rgba(14, 165, 233, 0.95)';
          ctx.shadowBlur = 10;
          ctx.fill();
          ctx.shadowBlur = 0;
        }
      }

      animationFrameId = window.requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      window.cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      id="bg-particles"
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 0,
      }}
    />
  );
};
