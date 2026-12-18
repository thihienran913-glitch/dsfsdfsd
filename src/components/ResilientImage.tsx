import React, { useState } from 'react';

interface ResilientImageProps {
  src?: string;
  alt: string;
  title: string;
  index?: string;
  className?: string;
  aspectClassName?: string;
  animated?: boolean;
  interactive?: boolean;
}

export const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  alt,
  title,
  index,
  className = '',
  aspectClassName = 'aspect-[4/3]',
  animated = true,
  interactive = true,
}) => {
  const [hasError, setHasError] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const [offset, setOffset] = useState({ x: 0, y: 0, hover: false });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!interactive) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setOffset({
      x: -nx * 14,
      y: -ny * 10,
      hover: true,
    });
  };

  const handlePointerLeave = () => {
    if (!interactive) return;
    setOffset({ x: 0, y: 0, hover: false });
  };

  if (!src || hasError) {
    return (
      <div
        className={`relative overflow-hidden bg-gradient-to-br from-[#0F1015] via-[#08080A] to-[#050505] border border-zinc-800/70 flex flex-col justify-between p-6 ${aspectClassName} ${className}`}
        role="img"
        aria-label={alt}
      >
        <svg
          className="absolute inset-0 w-full h-full opacity-35 pointer-events-none"
          viewBox="0 0 400 300"
          fill="none"
          aria-hidden="true"
        >
          <g className="animate-slow-orbit">
            <circle cx="200" cy="150" r="95" stroke="#52525B" strokeWidth="0.75" />
          </g>
          <g className="animate-slow-orbit-reverse">
            <circle
              cx="200"
              cy="150"
              r="52"
              stroke="#FFE600"
              strokeWidth="0.75"
              strokeDasharray="3 4"
            />
          </g>
          <line x1="0" y1="150" x2="400" y2="150" stroke="#27272A" strokeWidth="0.75" />
          <line x1="200" y1="0" x2="200" y2="300" stroke="#27272A" strokeWidth="0.75" />
        </svg>

        <div className="relative z-10 flex items-center justify-between text-xs font-mono tabular-nums text-zinc-400">
          <span>{index ? `BÀI TẬP ${index}` : 'TƯ LIỆU'}</span>
          <span className="text-[#FFE600]">ENDFIELD ARCHIVE</span>
        </div>
        <div className="relative z-10">
          <p className="font-display text-lg font-medium text-zinc-200 tracking-tight text-balance">
            {title}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`relative overflow-hidden bg-[#0A0A0D] group/img ${aspectClassName} ${className}`}
    >
      {!isLoaded && (
        <div
          className="absolute inset-0 bg-gradient-to-br from-[#101116] to-[#050505]"
          aria-hidden="true"
        />
      )}

      {/* Interactive Pointer-Parallax Wrapper */}
      <div
        style={{
          transform: interactive
            ? `translate3d(${offset.x}px, ${offset.y}px, 0) scale(${offset.hover ? 1.04 : 1})`
            : undefined,
          transition: offset.hover
            ? 'transform 160ms ease-out'
            : 'transform 520ms cubic-bezier(0.16, 1, 0.3, 1)',
        }}
        className="w-full h-full will-change-transform"
      >
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          loading="lazy"
          onLoad={() => setIsLoaded(true)}
          onError={() => setHasError(true)}
          className={`w-full h-full object-cover transition-opacity duration-700 ease-out ${
            animated ? 'animate-image-kenburns' : ''
          } ${isLoaded ? 'opacity-100' : 'opacity-0'}`}
        />
      </div>

      {/* Continuous Living Optical Scan Beam */}
      {animated && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-transparent via-[#FFE600]/14 to-transparent animate-optical-scan"
        />
      )}

      {/* Tactical Animated Corner Reticle Brackets */}
      {animated && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-3 animate-reticle-breathe"
        >
          <span className="absolute top-0 left-0 w-3 h-3 border-t border-l border-[#FFE600]/80" />
          <span className="absolute top-0 right-0 w-3 h-3 border-t border-r border-[#FFE600]/80" />
          <span className="absolute bottom-0 left-0 w-3 h-3 border-b border-l border-[#FFE600]/80" />
          <span className="absolute bottom-0 right-0 w-3 h-3 border-b border-r border-[#FFE600]/80" />
        </div>
      )}
    </div>
  );
};
