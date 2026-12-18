import React, { useEffect, useRef, useState } from 'react';

interface KineticTextProps {
  text: string;
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span';
  className?: string;
  style?: React.CSSProperties;
  delayMs?: number;
  staggerMs?: number;
  immediate?: boolean;
}

export const KineticText: React.FC<KineticTextProps> = ({
  text,
  as: Tag = 'h2',
  className = '',
  style,
  delayMs = 0,
  staggerMs = 42,
  immediate = false,
}) => {
  const containerRef = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (immediate) {
      const id = window.setTimeout(() => setVisible(true), 40);
      return () => window.clearTimeout(id);
    }

    const el = containerRef.current;
    if (!el) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion || typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.1, rootMargin: '0px 0px -20px 0px' }
    );

    observer.observe(el);
    const fallback = window.setTimeout(() => setVisible(true), 1000);

    return () => {
      observer.disconnect();
      window.clearTimeout(fallback);
    };
  }, [immediate]);

  const words = text.split(' ');

  return (
    <Tag
      ref={containerRef as React.RefObject<never>}
      style={style}
      className={className}
    >
      {words.map((word, idx) => (
        <span
          key={`${word}-${idx}`}
          className="inline-block overflow-hidden align-bottom mr-[0.26em] last:mr-0"
        >
          <span
            style={{
              transitionDelay: `${delayMs + idx * staggerMs}ms`,
            }}
            className={`inline-block transition-[transform,opacity] duration-600 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform ${
              visible
                ? 'translate-y-0 opacity-100'
                : 'translate-y-[108%] opacity-0'
            }`}
          >
            {word}
          </span>
        </span>
      ))}
    </Tag>
  );
};
