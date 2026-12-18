import React, { useEffect, useRef, useState } from 'react';

interface Ripple {
  id: number;
  x: number;
  y: number;
}

export const TacticalCursor: React.FC = () => {
  const [enabled, setEnabled] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isInteractive, setIsInteractive] = useState(false);
  const [isPressed, setIsPressed] = useState(false);
  const [ripples, setRipples] = useState<Ripple[]>([]);

  const dotRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);
  const coordsRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (!isFinePointer || reducedMotion) {
      setEnabled(false);
      return;
    }

    setEnabled(true);

    const pos = {
      x: window.innerWidth / 2,
      y: window.innerHeight / 2,
      ringX: window.innerWidth / 2,
      ringY: window.innerHeight / 2,
    };

    let rafId = 0;
    let rippleCounter = 0;

    const handleMove = (e: PointerEvent) => {
      pos.x = e.clientX;
      pos.y = e.clientY;
      setIsVisible(true);

      const target = e.target as HTMLElement | null;
      const interactiveEl = target?.closest(
        'a, button, input, textarea, [role="tab"], [role="button"]'
      );
      setIsInteractive(Boolean(interactiveEl));

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`;
      }
      if (coordsRef.current) {
        const rx = String(Math.round(pos.x)).padStart(4, '0');
        const ry = String(Math.round(pos.y)).padStart(4, '0');
        coordsRef.current.textContent = `${rx} · ${ry}`;
      }
    };

    const handleDown = (e: PointerEvent) => {
      setIsPressed(true);
      rippleCounter += 1;
      const id = rippleCounter;
      setRipples((prev) => [...prev.slice(-4), { id, x: e.clientX, y: e.clientY }]);
      window.setTimeout(() => {
        setRipples((prev) => prev.filter((r) => r.id !== id));
      }, 550);
    };

    const handleUp = () => setIsPressed(false);
    const handleLeave = () => setIsVisible(false);

    const animate = () => {
      pos.ringX += (pos.x - pos.ringX) * 0.16;
      pos.ringY += (pos.y - pos.ringY) * 0.16;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${pos.ringX}px, ${pos.ringY}px, 0)`;
      }
      rafId = window.requestAnimationFrame(animate);
    };

    window.addEventListener('pointermove', handleMove, { passive: true });
    window.addEventListener('pointerdown', handleDown, { passive: true });
    window.addEventListener('pointerup', handleUp, { passive: true });
    document.addEventListener('mouseleave', handleLeave);

    rafId = window.requestAnimationFrame(animate);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', handleMove);
      window.removeEventListener('pointerdown', handleDown);
      window.removeEventListener('pointerup', handleUp);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, []);

  if (!enabled) return null;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[70] pointer-events-none transition-opacity duration-200 ${
        isVisible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      {/* Click shockwave ripples */}
      {ripples.map((r) => (
        <div
          key={r.id}
          style={{
            left: r.x,
            top: r.y,
          }}
          className="fixed -translate-x-1/2 -translate-y-1/2 w-12 h-12 border border-[#FFE600] animate-cursor-ripple"
        />
      ))}

      {/* Spring-lagged outer tactical bracket reticle */}
      <div
        ref={ringRef}
        className="fixed top-0 left-0 will-change-transform"
        style={{ marginLeft: -22, marginTop: -22 }}
      >
        <div
          className={`relative w-11 h-11 transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            isPressed
              ? 'scale-75 rotate-45'
              : isInteractive
                ? 'scale-125 rotate-45'
                : 'scale-100 rotate-0'
          }`}
        >
          {/* 4 Endfield corner reticle ticks */}
          <span
            className={`absolute top-0 left-0 w-2.5 h-2.5 border-t-2 border-l-2 transition-colors ${
              isInteractive ? 'border-[#FFE600]' : 'border-[#FFE600]/80'
            }`}
          />
          <span
            className={`absolute top-0 right-0 w-2.5 h-2.5 border-t-2 border-r-2 transition-colors ${
              isInteractive ? 'border-[#FFE600]' : 'border-[#FFE600]/80'
            }`}
          />
          <span
            className={`absolute bottom-0 left-0 w-2.5 h-2.5 border-b-2 border-l-2 transition-colors ${
              isInteractive ? 'border-[#FFE600]' : 'border-[#FFE600]/80'
            }`}
          />
          <span
            className={`absolute bottom-0 right-0 w-2.5 h-2.5 border-b-2 border-r-2 transition-colors ${
              isInteractive ? 'border-[#FFE600]' : 'border-[#FFE600]/80'
            }`}
          />
        </div>

        {/* Live telemetry coordinate micro-readout */}
        <span
          ref={coordsRef}
          className={`absolute left-12 top-1 font-mono tabular-nums text-[10px] tracking-wider px-1.5 py-0.5 bg-[#111214]/85 text-[#FFE600] whitespace-nowrap transition-opacity duration-150 ${
            isInteractive ? 'opacity-100' : 'opacity-70'
          }`}
        >
          0000 · 0000
        </span>
      </div>

      {/* Crisp zero-lag center precision diamond */}
      <div
        ref={dotRef}
        className="fixed top-0 left-0 will-change-transform"
        style={{ marginLeft: -3, marginTop: -3 }}
      >
        <div
          className={`w-1.5 h-1.5 rotate-45 transition-transform duration-150 ${
            isInteractive
              ? 'scale-150 bg-[#FFE600]'
              : 'scale-100 bg-[#FFE600] ring-1 ring-[#111214]'
          }`}
        />
      </div>
    </div>
  );
};
