import React, { useState } from 'react';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import {
  HERO_METRICS,
  PORTFOLIO_GOALS,
  STUDENT_PROFILE,
} from '../data/portfolioData';
import { AnimatedMetric } from './AnimatedMetric';
import { KineticText } from './KineticText';
import { MagneticButton } from './MagneticButton';
import { ResilientImage } from './ResilientImage';
import { Reveal } from './Reveal';
import { ScrambleText } from './ScrambleText';

interface HeroSectionProps {
  onExploreWorks: () => void;
  onOpenInquiry: () => void;
}

const INTRO_MARQUEE_ITEMS = [
  'VŨ MINH KHANG',
  'PORTFOLIO KỸ NĂNG SỐ 2026',
  'TỐI GIẢN · TƯƠNG LAI · CHỦ ĐỘNG',
  '06 BÀI TẬP HỌC PHẦN',
  'KỸ THUẬT SỐ & LIÊM CHÍNH HỌC THUẬT',
];

export const HeroSection: React.FC<HeroSectionProps> = ({
  onExploreWorks,
  onOpenInquiry,
}) => {
  const [tilt, setTilt] = useState({ x: 0, y: 0, glareX: 50, glareY: 50 });
  const [isHovering, setIsHovering] = useState(false);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      x: (0.5 - py) * 5,
      y: (px - 0.5) * 6,
      glareX: px * 100,
      glareY: py * 100,
    });
  };

  const handlePointerLeave = () => {
    setIsHovering(false);
    setTilt({ x: 0, y: 0, glareX: 50, glareY: 50 });
  };

  return (
    <section
      id="gioi-thieu"
      className="relative pt-12 pb-0 endfield-grid-light border-b border-[#D5D7D0]"
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 pb-16 sm:pb-24">
        {/* Modern Minimalist Split-Screen Introduction */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Left Column: Spacious Architectural Typography & Clean Hairline Info */}
          <div className="lg:col-span-6 flex flex-col justify-between py-2">
            <div className="space-y-8">
              <div className="flex items-center gap-3 text-xs font-mono tabular-nums text-[#4A4D54]">
                <span className="inline-block w-2.5 h-2.5 bg-[#FFE600] border border-[#111214] animate-tactical-breathe" />
                <ScrambleText text="01 · TRANG GIỚI THIỆU" delayMs={50} />
              </div>

              <KineticText
                as="h1"
                text={STUDENT_PROFILE.fullName}
                immediate
                delayMs={90}
                staggerMs={75}
                className="font-display font-bold tracking-tight text-[#111214] leading-[1.03] text-balance"
                style={{ fontSize: 'clamp(2.5rem, 4.3vw, 4rem)' }}
              />

              {/* Clean Minimalist Hairline Spec Rows */}
              <div className="border-t border-[#111214]/15 divide-y divide-[#111214]/12">
                <div
                  className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-2 items-baseline animate-item-glide"
                  style={{ animationDelay: '180ms' }}
                >
                  <span className="sm:col-span-4 text-xs font-mono text-[#5A5D64]">
                    <ScrambleText text="NGÀNH HỌC" delayMs={180} />
                  </span>
                  <span className="sm:col-span-8 text-sm sm:text-base font-medium text-[#111214]">
                    {STUDENT_PROFILE.major}
                  </span>
                </div>

                <div
                  className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-2 items-baseline animate-item-glide"
                  style={{ animationDelay: '260ms' }}
                >
                  <span className="sm:col-span-4 text-xs font-mono text-[#5A5D64]">
                    <ScrambleText text="SỞ THÍCH" delayMs={240} />
                  </span>
                  <span className="sm:col-span-8 text-sm text-[#3A3D44] leading-relaxed">
                    {STUDENT_PROFILE.hobbies}
                  </span>
                </div>

                <div
                  className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-2 items-baseline animate-item-glide"
                  style={{ animationDelay: '340ms' }}
                >
                  <span className="sm:col-span-4 text-xs font-mono text-[#5A5D64]">
                    <ScrambleText text="ĐỊNH HƯỚNG" delayMs={300} />
                  </span>
                  <span className="sm:col-span-8 text-sm text-[#3A3D44] leading-relaxed">
                    {STUDENT_PROFILE.learningOrientation}
                  </span>
                </div>
              </div>
            </div>

            <div
              className="mt-10 pt-6 border-t border-[#D5D7D0] flex flex-wrap items-center gap-4 animate-hero-enter"
              style={{ animationDelay: '360ms' }}
            >
              <MagneticButton
                type="button"
                onClick={onExploreWorks}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 text-sm font-semibold text-[#111214] bg-[#FFE600] hover:bg-[#F0D800] chamfer-sm transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111214]"
              >
                <span>Xem 06 Bài tập Dự án</span>
                <ArrowDownRight className="w-4 h-4" />
              </MagneticButton>

              <MagneticButton
                type="button"
                strength={0.2}
                onClick={onOpenInquiry}
                className="inline-flex items-center gap-2 px-5 py-3.5 text-sm font-medium text-[#111214] bg-white/75 hover:bg-white border border-[#C8CAC2] chamfer-sm transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111214]"
              >
                <span>Kết nối &amp; Chia sẻ</span>
                <ArrowUpRight className="w-4 h-4 text-[#4A4D54]" />
              </MagneticButton>
            </div>
          </div>

          {/* Right Column: Chamfered Architectural Artwork + Living Orbital Reticle */}
          <div
            className="lg:col-span-6 flex animate-hero-enter"
            style={{ animationDelay: '160ms', perspective: '1100px' }}
          >
            <div
              onPointerEnter={() => setIsHovering(true)}
              onPointerMove={handlePointerMove}
              onPointerLeave={handlePointerLeave}
              style={{
                transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
                transition: isHovering
                  ? 'transform 120ms ease-out'
                  : 'transform 500ms cubic-bezier(0.16, 1, 0.3, 1)',
              }}
              className="relative w-full aspect-[16/10] lg:aspect-auto lg:min-h-[480px] chamfer-box overflow-hidden bg-[#111214] border border-[#111214] will-change-transform"
            >
              <ResilientImage
                src={STUDENT_PROFILE.heroImage}
                alt={STUDENT_PROFILE.heroCaption}
                title="Portfolio Kỹ năng Số"
                aspectClassName="w-full h-full"
                className="absolute inset-0 scale-[1.03]"
                interactive={false}
              />

              <svg
                aria-hidden="true"
                viewBox="0 0 400 400"
                className="pointer-events-none absolute right-6 top-6 w-28 h-28 sm:w-36 sm:h-36 opacity-65"
                fill="none"
              >
                <g className="animate-slow-orbit">
                  <circle
                    cx="200"
                    cy="200"
                    r="150"
                    stroke="#FFE600"
                    strokeWidth="1"
                    strokeDasharray="6 10"
                  />
                </g>
                <g className="animate-slow-orbit-reverse">
                  <circle
                    cx="200"
                    cy="200"
                    r="105"
                    stroke="#F4F4F5"
                    strokeWidth="0.75"
                    strokeDasharray="24 14"
                  />
                </g>
                <line x1="200" y1="184" x2="200" y2="216" stroke="#FFE600" strokeWidth="1" />
                <line x1="184" y1="200" x2="216" y2="200" stroke="#FFE600" strokeWidth="1" />
              </svg>

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 transition-opacity duration-300"
                style={{
                  opacity: isHovering ? 0.8 : 0.2,
                  background: `radial-gradient(circle at ${tilt.glareX}% ${tilt.glareY}%, rgba(255, 230, 0, 0.14), transparent 55%)`,
                }}
              />

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent"
              />

              <div className="absolute inset-x-0 bottom-0 p-6 flex items-end justify-between gap-4">
                <p className="text-xs sm:text-sm text-zinc-100 font-medium">
                  {STUDENT_PROFILE.heroCaption}
                </p>
                <span className="font-mono tabular-nums text-xs text-[#FFE600] whitespace-nowrap shrink-0">
                  <ScrambleText text={STUDENT_PROFILE.coordinates} delayMs={250} />
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Minimalist Portfolio Goals Row */}
        <div className="mt-16 pt-10 border-t border-[#D5D7D0]">
          <Reveal>
            <div className="flex items-baseline justify-between gap-4 mb-8">
              <p className="text-xs font-mono text-[#4A4D54]">
                <ScrambleText text="MỤC TIÊU CỦA PORTFOLIO NÀY" />
              </p>
              <span className="hidden sm:inline text-xs font-mono text-[#6A6D75]">
                <ScrambleText text="03 TRỌNG TÂM LƯU TRỮ" delayMs={100} />
              </span>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {PORTFOLIO_GOALS.map((goal, idx) => (
              <Reveal key={goal.index} delayMs={idx * 90}>
                <div
                  onPointerMove={(e) => {
                    const r = e.currentTarget.getBoundingClientRect();
                    e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
                    e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
                  }}
                  className="spotlight-surface h-full pt-5 border-t-2 border-[#111214]/20 hover:border-[#111214] transition-colors duration-200 flex flex-col justify-between gap-4 group"
                >
                  <div className="space-y-2.5">
                    <span className="inline-block font-mono tabular-nums text-xs px-2 py-0.5 bg-[#FFE600] text-[#111214] font-semibold">
                      {goal.index}
                    </span>
                    <KineticText
                      as="h2"
                      text={goal.title}
                      delayMs={idx * 90}
                      staggerMs={30}
                      className="font-display text-lg font-bold text-[#111214] leading-snug"
                    />
                    <p className="text-sm text-[#40434A] leading-relaxed">
                      {goal.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Full-Width Animated Telemetry Strip */}
        <div className="mt-12 pt-8 border-t border-[#D5D7D0] grid grid-cols-2 lg:grid-cols-4 gap-8">
          {HERO_METRICS.map((item, idx) => (
            <Reveal key={item.label} delayMs={idx * 70}>
              <AnimatedMetric
                value={item.value}
                label={item.label}
                delayMs={idx * 90}
              />
            </Reveal>
          ))}
        </div>
      </div>

      {/* Continuous Non-Stop Horizontal Marquee Ribbon */}
      <div
        aria-hidden="true"
        className="w-full overflow-hidden bg-[#111214] text-[#FFE600] py-3 select-none border-t border-[#26282E]"
      >
        <div className="animate-marquee flex items-center gap-10 text-xs font-mono font-medium tracking-widest">
          {[
            ...INTRO_MARQUEE_ITEMS,
            ...INTRO_MARQUEE_ITEMS,
            ...INTRO_MARQUEE_ITEMS,
            ...INTRO_MARQUEE_ITEMS,
          ].map((item, idx) => (
            <span key={idx} className="inline-flex items-center gap-10 whitespace-nowrap">
              <span>{item}</span>
              <span className="text-zinc-600">//</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};
