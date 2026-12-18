import React, { useEffect, useRef, useState } from 'react';

interface ScrambleTextProps {
  text: string;
  className?: string;
  triggerOnHover?: boolean;
  delayMs?: number;
}

const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789·/';

export const ScrambleText: React.FC<ScrambleTextProps> = ({
  text,
  className = '',
  triggerOnHover = true,
  delayMs = 0,
}) => {
  const ref = useRef<HTMLSpanElement | null>(null);
  const [rendered, setRendered] = useState(text);
  const animatingRef = useRef(false);

  const runScramble = () => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion || animatingRef.current) {
      setRendered(text);
      return;
    }

    animatingRef.current = true;
    const totalFrames = 14;
    let frame = 0;

    const timer = window.setInterval(() => {
      frame += 1;
      const progress = frame / totalFrames;
      const revealCount = Math.floor(progress * text.length);

      const next = text
        .split('')
        .map((char, idx) => {
          if (char === ' ' || char === '·' || char === ':') return char;
          if (idx < revealCount) return char;
          return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
        })
        .join('');

      setRendered(next);

      if (frame >= totalFrames) {
        window.clearInterval(timer);
        setRendered(text);
        animatingRef.current = false;
      }
    }, 26);
  };

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion || typeof IntersectionObserver === 'undefined') {
      setRendered(text);
      return;
    }

    let timeoutId = 0;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            timeoutId = window.setTimeout(runScramble, delayMs);
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      window.clearTimeout(timeoutId);
    };
  }, [text, delayMs]);

  return (
    <span
      ref={ref}
      onMouseEnter={triggerOnHover ? runScramble : undefined}
      className={className}
    >
      {rendered}
    </span>
  );
};
