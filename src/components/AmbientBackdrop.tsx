import { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  rotation: number;
  rotationSpeed: number;
  alpha: number;
  twinklePhase: number;
  twinkleSpeed: number;
  swayOffset: number;
  swaySpeed: number;
  kind: 'petal' | 'star' | 'heart' | 'shimmer';
  color: string;
  isBurst?: boolean;
}

const PETAL_COLORS = [
  'rgba(229, 134, 168, 0.68)', // blush rose
  'rgba(241, 174, 198, 0.72)', // soft petal pink
  'rgba(205, 166, 219, 0.56)', // muted lavender
  'rgba(250, 212, 226, 0.76)', // pearl rose
  'rgba(216, 122, 157, 0.62)', // dusty rose
];

const STAR_COLORS = [
  'rgba(255, 250, 240, 0.95)', // warm starlight
  'rgba(255, 224, 236, 0.92)', // rose shimmer
  'rgba(237, 222, 255, 0.88)', // soft lavender glow
];

interface AmbientBackdropProps {
  burstKey: number;
  enhancedAtmosphere?: boolean;
}

export function AmbientBackdrop({ burstKey, enhancedAtmosphere = false }: AmbientBackdropProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const particlesRef = useRef<Particle[]>([]);
  const lastBurstRef = useRef<number>(burstKey);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    const createParticle = (startTop = false, isBurst = false): Particle => {
      const kinds: Particle['kind'][] = enhancedAtmosphere
        ? ['petal', 'petal', 'petal', 'star', 'star', 'shimmer', 'heart']
        : ['petal', 'petal', 'star', 'heart', 'shimmer'];
      const kind = kinds[Math.floor(Math.random() * kinds.length)];
      const color =
        kind === 'star' || kind === 'shimmer'
          ? STAR_COLORS[Math.floor(Math.random() * STAR_COLORS.length)]
          : PETAL_COLORS[Math.floor(Math.random() * PETAL_COLORS.length)];

      if (isBurst) {
        const angle = -Math.PI / 2 + (Math.random() - 0.5) * 2.2;
        const speed = 1.8 + Math.random() * 3.4;
        return {
          x: width * 0.5 + (Math.random() - 0.5) * Math.min(width * 0.28, 200),
          y: height * 0.45 + (Math.random() - 0.5) * 60,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 0.8,
          size: kind === 'star' ? 4.5 + Math.random() * 5.5 : 6 + Math.random() * 8,
          rotation: Math.random() * Math.PI * 2,
          rotationSpeed: (Math.random() - 0.5) * 0.045,
          alpha: 0.92,
          twinklePhase: Math.random() * Math.PI * 2,
          twinkleSpeed: 0.08 + Math.random() * 0.06,
          swayOffset: Math.random() * Math.PI * 2,
          swaySpeed: 0.02 + Math.random() * 0.025,
          kind,
          color,
          isBurst: true,
        };
      }

      return {
        x: Math.random() * width,
        y: startTop ? -26 - Math.random() * 80 : Math.random() * height,
        vx: (Math.random() - 0.5) * 0.28,
        vy: kind === 'star' || kind === 'shimmer' ? 0.14 + Math.random() * 0.24 : 0.34 + Math.random() * 0.52,
        size:
          kind === 'star'
            ? 4 + Math.random() * 5.2
            : kind === 'shimmer'
              ? 2 + Math.random() * 3
              : 6.5 + Math.random() * 7.5,
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() - 0.5) * 0.018,
        alpha: kind === 'star' || kind === 'shimmer' ? 0.5 + Math.random() * 0.45 : 0.45 + Math.random() * 0.4,
        twinklePhase: Math.random() * Math.PI * 2,
        twinkleSpeed: 0.03 + Math.random() * 0.04,
        swayOffset: Math.random() * Math.PI * 2,
        swaySpeed: 0.012 + Math.random() * 0.018,
        kind,
        color,
      };
    };

    const baseCount = width < 640 ? (enhancedAtmosphere ? 32 : 22) : enhancedAtmosphere ? 48 : 34;
    particlesRef.current = Array.from({ length: baseCount }, () => createParticle(false));

    const drawPetal = (p: Particle) => {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotation);
      ctx.globalAlpha = p.alpha;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.moveTo(0, -p.size);
      ctx.bezierCurveTo(p.size * 0.92, -p.size * 0.45, p.size * 0.8, p.size * 0.85, 0, p.size);
      ctx.bezierCurveTo(-p.size * 0.8, p.size * 0.85, -p.size * 0.92, -p.size * 0.45, 0, -p.size);
      ctx.fill();
      ctx.restore();
    };

    const drawStar = (p: Particle) => {
      const twinkle = 0.55 + 0.45 * Math.sin(p.twinklePhase);
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotation);
      ctx.globalAlpha = p.alpha * twinkle;
      ctx.shadowColor = 'rgba(255, 224, 240, 0.95)';
      ctx.shadowBlur = 10;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      const r = p.size * (0.85 + 0.25 * twinkle);
      const inner = r * 0.24;
      for (let i = 0; i < 4; i++) {
        const angle = (i * Math.PI) / 2;
        const nextAngle = angle + Math.PI / 4;
        if (i === 0) ctx.moveTo(Math.cos(angle) * r, Math.sin(angle) * r);
        else ctx.lineTo(Math.cos(angle) * r, Math.sin(angle) * r);
        ctx.lineTo(Math.cos(nextAngle) * inner, Math.sin(nextAngle) * inner);
      }
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    };

    const drawShimmer = (p: Particle) => {
      const twinkle = 0.45 + 0.55 * Math.sin(p.twinklePhase);
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.globalAlpha = p.alpha * twinkle;
      ctx.shadowColor = 'rgba(255, 240, 246, 0.95)';
      ctx.shadowBlur = 12;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(0, 0, p.size, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    };

    const drawHeart = (p: Particle) => {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotation * 0.35);
      ctx.globalAlpha = p.alpha * 0.85;
      ctx.fillStyle = p.color;
      const s = p.size * 0.52;
      ctx.beginPath();
      ctx.moveTo(0, s * 0.7);
      ctx.bezierCurveTo(-s * 1.4, -s * 0.2, -s * 0.8, -s * 1.35, 0, -s * 0.55);
      ctx.bezierCurveTo(s * 0.8, -s * 1.35, s * 1.4, -s * 0.2, 0, s * 0.7);
      ctx.fill();
      ctx.restore();
    };

    const renderFrame = () => {
      ctx.clearRect(0, 0, width, height);

      if (lastBurstRef.current !== burstKey) {
        lastBurstRef.current = burstKey;
        if (!prefersReducedMotion) {
          const burstItems = Array.from({ length: 32 }, () => createParticle(false, true));
          particlesRef.current.push(...burstItems);
        }
      }

      const nextList: Particle[] = [];
      for (const p of particlesRef.current) {
        if (!prefersReducedMotion) {
          p.swayOffset += p.swaySpeed;
          p.twinklePhase += p.twinkleSpeed;
          if (p.isBurst) {
            p.vy += 0.042;
            p.vx *= 0.99;
            p.x += p.vx + Math.sin(p.swayOffset) * 0.35;
            p.y += p.vy;
            p.alpha -= 0.0065;
          } else {
            p.x += p.vx + Math.sin(p.swayOffset) * 0.36;
            p.y += p.vy;
          }
          p.rotation += p.rotationSpeed;
        }

        if (p.kind === 'petal') drawPetal(p);
        else if (p.kind === 'star') drawStar(p);
        else if (p.kind === 'shimmer') drawShimmer(p);
        else drawHeart(p);

        if (p.isBurst) {
          if (p.alpha > 0.03 && p.y < height + 40) {
            nextList.push(p);
          }
        } else {
          if (p.y > height + 26) {
            nextList.push(createParticle(true, false));
          } else {
            nextList.push(p);
          }
        }
      }

      particlesRef.current = nextList;
    };

    let rafId = 0;
    const loop = () => {
      renderFrame();
      if (!prefersReducedMotion) {
        rafId = window.requestAnimationFrame(loop);
      }
    };

    loop();

    return () => {
      window.removeEventListener('resize', handleResize);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [burstKey, enhancedAtmosphere]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-10 h-full w-full"
    />
  );
}
