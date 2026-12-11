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

const FLOATING_TAGS = ['NODE_0x2F71', 'LAYER // 07', 'EDGE_MSK1', 'SIG_0x9A'] as const;

export function NetworkBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) {
      return;
    }

    const ctx = canvas.getContext('2d');
    if (!ctx) {
      return;
    }

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let nodes: GraphNode[] = [];
    let rafId = 0;

    const buildNodes = () => {
      const targetCount = Math.max(22, Math.min(46, Math.floor((width * height) / 34000)));
      const next: GraphNode[] = [];

      for (let i = 0; i < targetCount; i++) {
        // Deterministic pseudo-random distribution so initial layout is balanced across viewport.
        const seedA = Math.sin(i * 12.9898 + 78.233) * 43758.5453;
        const seedB = Math.sin(i * 93.9898 + 19.137) * 24634.6345;
        const rx = seedA - Math.floor(seedA);
        const ry = seedB - Math.floor(seedB);

        const angle = (i * 2.39996) % (Math.PI * 2);
        const speed = 0.14 + (i % 5) * 0.035;
        const isCrimson = i % 3 === 0;

        next.push({
          x: rx * width,
          y: ry * height,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          radius: i < 4 ? 2.6 : 1.4 + (i % 3) * 0.45,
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

      const linkDistance = width < 768 ? 135 : 185;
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
            const alpha = strength * 0.2;
            const edgeColor =
              a.tone === 'crimson' && b.tone === 'crimson'
                ? `rgba(255, 30, 66, ${alpha.toFixed(3)})`
                : a.tone === 'crimson' || b.tone === 'crimson'
                  ? `rgba(196, 62, 168, ${(alpha * 0.92).toFixed(3)})`
                  : `rgba(139, 92, 246, ${alpha.toFixed(3)})`;

            ctx.strokeStyle = edgeColor;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      // Draw glowing nodes & subtle floating coordinate labels.
      ctx.font = '10px "JetBrains Mono", monospace';
      for (const node of nodes) {
        const isCrimson = node.tone === 'crimson';

        // Soft ambient halo
        const haloRadius = node.radius * 5.2;
        const grad = ctx.createRadialGradient(
          node.x,
          node.y,
          0,
          node.x,
          node.y,
          haloRadius,
        );
        grad.addColorStop(
          0,
          isCrimson ? 'rgba(255, 30, 66, 0.34)' : 'rgba(139, 92, 246, 0.32)',
        );
        grad.addColorStop(1, 'rgba(6, 5, 11, 0)');

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(node.x, node.y, haloRadius, 0, Math.PI * 2);
        ctx.fill();

        // Crisp node core
        ctx.fillStyle = isCrimson
          ? 'rgba(255, 30, 66, 0.8)'
          : 'rgba(139, 92, 246, 0.78)';
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
        ctx.fill();

        // Tagged anchor node reticle & faint floating coordinates
        if (node.tag) {
          ctx.strokeStyle = isCrimson
            ? 'rgba(255, 30, 66, 0.25)'
            : 'rgba(139, 92, 246, 0.25)';
          ctx.lineWidth = 0.75;
          ctx.beginPath();
          ctx.arc(node.x, node.y, node.radius + 5, 0, Math.PI * 2);
          ctx.stroke();

          ctx.fillStyle = isCrimson
            ? 'rgba(255, 120, 146, 0.28)'
            : 'rgba(167, 139, 250, 0.28)';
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

    window.addEventListener('resize', handleResize);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <canvas ref={canvasRef} className="block h-full w-full opacity-85" />

      {/* Whisper-faint CRT scanlines */}
      <div className="wired-scanlines absolute inset-0" />

      {/* Restrained static corner coordinates */}
      <div className="hidden font-mono text-[10px] tracking-[0.22em] text-violet-300/20 lg:block">
        <span className="fixed bottom-3 left-4">NODE_0x2F71 // LAYER 07</span>
        <span className="fixed bottom-3 right-4">PROTOCOL // WIRED_OS</span>
      </div>
    </div>
  );
}
