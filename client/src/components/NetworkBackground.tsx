import { useEffect, useRef } from 'react';

interface GraphNode {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  tone: 'crimson' | 'violet';
  tag?: string;
}

const FLOATING_TAGS = ['NODE_0x2F71', 'LAYER // 07', 'NODE_01', 'SIG_0x9A'] as const;

function createGlowSprite(colorRgba: string): HTMLCanvasElement {
  const size = 32;
  const sprite = document.createElement('canvas');
  sprite.width = size;
  sprite.height = size;
  const sCtx = sprite.getContext('2d');
  if (sCtx) {
    const half = size / 2;
    const grad = sCtx.createRadialGradient(half, half, 0, half, half, half);
    grad.addColorStop(0, colorRgba);
    grad.addColorStop(1, 'rgba(6, 5, 11, 0)');
    sCtx.fillStyle = grad;
    sCtx.fillRect(0, 0, size, size);
  }
  return sprite;
}

export function NetworkBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) {
      return;
    }

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) {
      return;
    }

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const crimsonSprite = createGlowSprite('rgba(255, 30, 66, 0.34)');
    const violetSprite = createGlowSprite('rgba(139, 92, 246, 0.32)');

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let nodes: GraphNode[] = [];
    let rafId = 0;

    const buildNodes = () => {
      const targetCount = Math.max(20, Math.min(40, Math.floor((width * height) / 38000)));
      const next: GraphNode[] = [];

      for (let i = 0; i < targetCount; i++) {
        const seedA = Math.sin(i * 12.9898 + 78.233) * 43758.5453;
        const seedB = Math.sin(i * 93.9898 + 19.137) * 24634.6345;
        const rx = seedA - Math.floor(seedA);
        const ry = seedB - Math.floor(seedB);

        const angle = (i * 2.39996) % (Math.PI * 2);
        const speed = 0.14 + (i % 5) * 0.032;
        const isCrimson = i % 3 === 0;

        next.push({
          x: rx * width,
          y: ry * height,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          radius: i < 4 ? 2.5 : 1.4 + (i % 3) * 0.45,
          tone: isCrimson ? 'crimson' : 'violet',
          tag: i < FLOATING_TAGS.length ? FLOATING_TAGS[i] : undefined,
        });
      }

      nodes = next;
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildNodes();
    };

    const renderFrame = (animate: boolean) => {
      ctx.clearRect(0, 0, width, height);

      const linkDistance = width < 768 ? 130 : 180;
      const linkDistSq = linkDistance * linkDistance;

      if (animate) {
        for (const node of nodes) {
          node.x += node.vx;
          node.y += node.vy;

          if (node.x < -20) node.x = width + 20;
          if (node.x > width + 20) node.x = -20;
          if (node.y < -20) node.y = height + 20;
          if (node.y > height + 20) node.y = -20;
        }
      }

      // Draw thin constellation edges.
      ctx.lineWidth = 0.85;
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        if (!a) continue;

        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          if (!b) continue;

          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const distSq = dx * dx + dy * dy;

          if (distSq < linkDistSq) {
            const strength = 1 - Math.sqrt(distSq) / linkDistance;
            const alpha = strength * 0.19;
            ctx.strokeStyle =
              a.tone === 'crimson' && b.tone === 'crimson'
                ? `rgba(255, 30, 66, ${alpha.toFixed(3)})`
                : a.tone === 'crimson' || b.tone === 'crimson'
                  ? `rgba(196, 62, 168, ${(alpha * 0.9).toFixed(3)})`
                  : `rgba(139, 92, 246, ${alpha.toFixed(3)})`;

            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      // Draw cached glow sprites + crisp cores (zero per-frame gradient allocations).
      ctx.font = '10px "JetBrains Mono", monospace';
      for (const node of nodes) {
        const isCrimson = node.tone === 'crimson';
        const haloSize = node.radius * 10;
        const sprite = isCrimson ? crimsonSprite : violetSprite;
        ctx.drawImage(
          sprite,
          node.x - haloSize * 0.5,
          node.y - haloSize * 0.5,
          haloSize,
          haloSize,
        );

        ctx.fillStyle = isCrimson
          ? 'rgba(255, 30, 66, 0.82)'
          : 'rgba(139, 92, 246, 0.78)';
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
        ctx.fill();

        if (node.tag) {
          ctx.strokeStyle = isCrimson
            ? 'rgba(255, 30, 66, 0.24)'
            : 'rgba(139, 92, 246, 0.24)';
          ctx.lineWidth = 0.75;
          ctx.beginPath();
          ctx.arc(node.x, node.y, node.radius + 5, 0, Math.PI * 2);
          ctx.stroke();

          ctx.fillStyle = isCrimson
            ? 'rgba(255, 120, 146, 0.26)'
            : 'rgba(167, 139, 250, 0.26)';
          ctx.fillText(node.tag, node.x + 11, node.y + 3);
        }
      }
    };

    const tick = () => {
      if (!document.hidden) {
        renderFrame(true);
      }
      rafId = window.requestAnimationFrame(tick);
    };

    resize();
    if (reducedMotion) {
      renderFrame(false);
    } else {
      rafId = window.requestAnimationFrame(tick);
    }

    const handleResize = () => {
      resize();
      if (reducedMotion) {
        renderFrame(false);
      }
    };

    window.addEventListener('resize', handleResize, { passive: true });
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden [contain:strict] [will-change:transform]"
    >
      <canvas ref={canvasRef} className="block h-full w-full opacity-85" />

      {/* Whisper-faint CRT scanlines on the same isolated layer */}
      <div className="wired-scanlines absolute inset-0" />

      {/* Restrained corner coordinates inside the isolated fixed layer */}
      <div className="hidden font-mono text-[10px] tracking-[0.22em] text-violet-300/20 lg:block">
        <span className="absolute bottom-3 left-4">NODE_0x2F71 // LAYER 07</span>
        <span className="absolute bottom-3 right-4">PROTOCOL // WIRED_OS</span>
      </div>
    </div>
  );
}
