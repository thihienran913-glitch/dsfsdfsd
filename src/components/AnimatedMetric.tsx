import React, { useEffect, useRef, useState } from 'react';

interface AnimatedMetricProps {
  value: string;
  label: string;
  delayMs?: number;
  dark?: boolean;
}

export const AnimatedMetric: React.FC<AnimatedMetricProps> = ({
  value,
  label,
  delayMs = 0,
  dark = false,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [displayValue, setDisplayValue] = useState(value);
  const [hasStarted, setHasStarted] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion || typeof IntersectionObserver === 'undefined') {
      setHasStarted(true);
      setDisplayValue(value);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setHasStarted(true);
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [value]);

  useEffect(() => {
    if (!hasStarted) return;

    const match = value.match(/^([^\d.-]*)(-?\d+(?:\.\d+)?)(.*)$/);
    if (!match) {
      setDisplayValue(value);
      return;
    }

    const [, prefix, numStr, suffix] = match;
    const target = parseFloat(numStr);
    const decimals = numStr.includes('.') ? numStr.split('.')[1].length : 0;
    const padLength =
      decimals === 0 && numStr.startsWith('0') && numStr.length > 1
        ? numStr.length
        : 0;

    let rafId = 0;
    const duration = 900;
    const startTime = performance.now() + delayMs;

    const step = (now: number) => {
      if (now < startTime) {
        rafId = window.requestAnimationFrame(step);
        return;
      }

      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / duration);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = target * eased;

      let formatted =
        decimals > 0
          ? current.toFixed(decimals)
          : Math.round(current).toString();

      if (padLength > 0 && current >= 0) {
        formatted = formatted.padStart(padLength, '0');
      }

      setDisplayValue(`${prefix}${formatted}${suffix}`);

      if (progress < 1) {
        rafId = window.requestAnimationFrame(step);
      } else {
        setDisplayValue(value);
      }
    };

    rafId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(rafId);
  }, [hasStarted, value, delayMs]);

  return (
    <div ref={containerRef} className="space-y-2 group">
      <div className="space-y-1">
        <p
          className={`font-display text-2xl sm:text-3xl font-bold tabular-nums tracking-tight transition-transform duration-300 group-hover:translate-x-1 ${
            dark ? 'text-white' : 'text-[#111214]'
          }`}
        >
          {displayValue}
        </p>
        <p
          className={`text-xs sm:text-sm leading-snug ${
            dark ? 'text-zinc-400' : 'text-[#4A4D54]'
          }`}
        >
          {label}
        </p>
      </div>

      {/* Animated hairline telemetry gauge */}
      <div
        aria-hidden="true"
        className={`h-[2px] w-full overflow-hidden ${
          dark ? 'bg-[#26282E]' : 'bg-[#D5D7D0]'
        }`}
      >
        <div
          style={{
            transform: hasStarted ? 'scaleX(1)' : 'scaleX(0)',
            transitionDelay: `${delayMs + 120}ms`,
          }}
          className={`h-full origin-left transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            dark ? 'bg-[#FFE600]' : 'bg-[#111214]'
          }`}
        />
      </div>
    </div>
  );
};
