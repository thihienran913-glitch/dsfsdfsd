import React, { useEffect, useRef } from 'react';

interface GridNode {
  baseX: number;
  baseY: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  phase: number;
}

interface TrailPoint {
  x: number;
  y: number;
  life: number;
}

interface PulseWave {
  x: number;
  y: number;
  radius: number;
  alpha: number;
}

export const AmbientCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    let animationFrameId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const pointer = {
      x: width * 0.55,
      y: height * 0.35,
      targetX: width * 0.55,
      targetY: height * 0.35,
      vx: 0,
      vy: 0,
      active: false,
    };

    let nodes: GridNode[] = [];
    const trail: TrailPoint[] = [];
    const pulses: PulseWave[] = [];

    const buildNodes = () => {
      const spacing = width < 768 ? 110 : 128;
      const cols = Math.ceil(width / spacing) + 1;
      const rows = Math.ceil(height / spacing) + 1;
      const list: GridNode[] = [];
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const bx = c * spacing;
          const by = r * spacing;
          list.push({
            baseX: bx,
            baseY: by,
            x: bx,
            y: by,
            vx: 0,
            vy: 0,
            phase: (r * 0.7 + c * 0.4) % (Math.PI * 2),
          });
        }
      }
      nodes = list;
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildNodes();
    };

    resize();

    const handlePointerMove = (e: PointerEvent) => {
      pointer.targetX = e.clientX;
      pointer.targetY = e.clientY;
      pointer.active = true;
      trail.push({ x: e.clientX, y: e.clientY, life: 1 });
      if (trail.length > 26) trail.shift();
    };

    const handlePointerDown = (e: PointerEvent) => {
      pulses.push({
        x: e.clientX,
        y: e.clientY,
        radius: 6,
        alpha: 0.45,
      });
    };

    const handlePointerLeave = () => {
      pointer.active = false;
    };

    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerdown', handlePointerDown, { passive: true });
    document.addEventListener('mouseleave', handlePointerLeave);

    let time = 0;

    const render = () => {
      time += 0.008;
      ctx.clearRect(0, 0, width, height);

      const prevX = pointer.x;
      const prevY = pointer.y;
      pointer.x += (pointer.targetX - pointer.x) * 0.12;
      pointer.y += (pointer.targetY - pointer.y) * 0.12;
      pointer.vx = pointer.x - prevX;
      pointer.vy = pointer.y - prevY;

      // 1. Dynamic Topographical Contour Lines bending smoothly around cursor
      ctx.lineWidth = 0.85;
      for (let i = 0; i < 5; i++) {
        ctx.beginPath();
        const baseY = height * (0.14 + i * 0.18);
        const amp = 22 + i * 7;
        const freq = 0.0024 - i * 0.00025;
        ctx.strokeStyle =
          i === 2
            ? 'rgba(17, 18, 20, 0.1)'
            : 'rgba(17, 18, 20, 0.05)';

        for (let x = 0; x <= width; x += 22) {
          const dx = x - pointer.x;
          const dy = baseY - pointer.y;
          const dist = Math.hypot(dx, dy);
          const influence = Math.max(0, 1 - dist / 280);
          const deflect = Math.sin(influence * Math.PI) * 34;
          const y =
            baseY +
            Math.sin(x * freq + time + i * 1.1) * amp +
            Math.cos(x * freq * 0.55 - time * 0.6) * 10 +
            (pointer.y > baseY ? -deflect : deflect);
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }

      // 2. Magnetic Architectural Crosshair Grid reacting to pointer displacement
      const magnetRadius = 210;
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        const dx = n.x - pointer.x;
        const dy = n.y - pointer.y;
        const dist = Math.hypot(dx, dy);

        if (dist < magnetRadius && dist > 1) {
          const force = (1 - dist / magnetRadius) * 18;
          const targetX = n.baseX + (dx / dist) * force;
          const targetY = n.baseY + (dy / dist) * force;
          n.vx += (targetX - n.x) * 0.14;
          n.vy += (targetY - n.y) * 0.14;
        } else {
          n.vx += (n.baseX - n.x) * 0.08;
          n.vy += (n.baseY - n.y) * 0.08;
        }

        n.vx *= 0.78;
        n.vy *= 0.78;
        n.x += n.vx;
        n.y += n.vy;

        const proximity = Math.max(0, 1 - dist / magnetRadius);
        const alpha = 0.1 + proximity * 0.35;

        // Draw crisp architectural '+' node
        ctx.strokeStyle =
          proximity > 0.45
            ? `rgba(17, 18, 20, ${alpha})`
            : `rgba(17, 18, 20, ${alpha})`;
        ctx.lineWidth = proximity > 0.45 ? 1.2 : 0.75;
        const arm = 3 + proximity * 3;
        ctx.beginPath();
        ctx.moveTo(n.x - arm, n.y);
        ctx.lineTo(n.x + arm, n.y);
        ctx.moveTo(n.x, n.y - arm);
        ctx.lineTo(n.x, n.y + arm);
        ctx.stroke();

        // Connect nearby nodes to cursor with fine tactical vector lines
        if (dist < 165 && pointer.active) {
          ctx.beginPath();
          ctx.moveTo(n.x, n.y);
          ctx.lineTo(pointer.x, pointer.y);
          ctx.strokeStyle = `rgba(17, 18, 20, ${(1 - dist / 165) * 0.16})`;
          ctx.lineWidth = 0.7;
          ctx.stroke();
        }
      }

      // 3. Smooth Kinetic Pointer Wake Trail
      if (trail.length > 1) {
        for (let i = 1; i < trail.length; i++) {
          const p0 = trail[i - 1];
          const p1 = trail[i];
          ctx.beginPath();
          ctx.moveTo(p0.x, p0.y);
          ctx.lineTo(p1.x, p1.y);
          ctx.strokeStyle = `rgba(255, 210, 0, ${p1.life * 0.55})`;
          ctx.lineWidth = p1.life * 2.2;
          ctx.stroke();
        }
        for (let i = trail.length - 1; i >= 0; i--) {
          trail[i].life -= 0.045;
          if (trail[i].life <= 0) trail.splice(i, 1);
        }
      }

      // 4. Click Impulse Radar Rings
      for (let i = pulses.length - 1; i >= 0; i--) {
        const pw = pulses[i];
        pw.radius += 5.2;
        pw.alpha *= 0.93;

        ctx.beginPath();
        ctx.arc(pw.x, pw.y, pw.radius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(17, 18, 20, ${pw.alpha})`;
        ctx.lineWidth = 1.1;
        ctx.stroke();

        if (pw.alpha < 0.02) {
          pulses.splice(i, 1);
        }
      }

      if (!prefersReducedMotion) {
        animationFrameId = window.requestAnimationFrame(render);
      }
    };

    render();

    return () => {
      window.cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('mouseleave', handlePointerLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none"
    />
  );
};
