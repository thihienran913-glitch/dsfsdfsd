import React, { useState } from 'react';
import {
  SUMMARY_REFLECTION,
  SUMMARY_SKILLS,
  SummarySkillItem,
} from '../data/portfolioData';
import { KineticText } from './KineticText';
import { Reveal } from './Reveal';
import { ScrambleText } from './ScrambleText';

const MARQUEE_PHRASES = [
  'TRANG TỔNG KẾT',
  'TRẢI NGHIỆM CÁ NHÂN',
  'KIẾN THỨC & KỸ NĂNG SỐ',
  'ĐIỂM TÂM ĐẮC NHẤT',
  'THÁCH THỨC & VƯỢT QUA',
  'LIÊM CHÍNH HỌC THUẬT',
];

export const ArchitectDossier: React.FC = () => {
  const [activeSkill, setActiveSkill] = useState<SummarySkillItem>(
    SUMMARY_SKILLS[0]
  );

  return (
    <>
      {/* High-Contrast Endfield Ticker Divider */}
      <div
        aria-hidden="true"
        className="w-full overflow-hidden bg-[#FFE600] text-[#111214] py-2.5 select-none border-b border-[#111214]"
      >
        <div className="animate-marquee flex items-center gap-8 text-xs font-mono font-semibold tracking-wider">
          {[...MARQUEE_PHRASES, ...MARQUEE_PHRASES, ...MARQUEE_PHRASES].map(
            (phrase, index) => (
              <span key={index} className="inline-flex items-center gap-8 whitespace-nowrap">
                <span>{phrase}</span>
                <span>//</span>
              </span>
            )
          )}
        </div>
      </div>

      {/* Section 3: Trang Tổng kết — Trải nghiệm, Điểm tâm đắc & Thách thức (#tong-ket) */}
      <section
        id="tong-ket"
        className="py-20 sm:py-28 bg-transparent text-[#111214] endfield-grid-light border-b border-[#D5D7D0]"
      >
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 space-y-16">
          {/* Part A: Personal Experience & Reflection */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            <Reveal direction="left" className="lg:col-span-5 space-y-5">
              <div className="flex items-center gap-2.5 text-xs font-mono text-[#4A4D54]">
                <span className="inline-block w-2.5 h-2.5 bg-[#111214] animate-tactical-breathe" />
                <ScrambleText text="03 · TRANG TỔNG KẾT · CẢM NHẬN & CHIÊM NGHIỆM" />
              </div>
              <KineticText
                as="h2"
                text="Nhìn lại hành trình xây dựng Portfolio kỹ năng số."
                className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#111214] text-balance"
              />

              <div className="pt-4 space-y-3 border-t border-[#D5D7D0]">
                {[
                  { label: 'Thu thập & Chuẩn hóa 06 Bài tập', pct: '100%' },
                  { label: 'Kiểm chứng Nguồn tin & Trích dẫn', pct: '100%' },
                  { label: 'Thiết kế Giao diện & Hoạt họa Web', pct: '96%' },
                ].map((stage, idx) => (
                  <Reveal
                    key={stage.label}
                    delayMs={120 + idx * 90}
                    direction="left"
                  >
                    <div className="group space-y-1.5">
                      <div className="flex items-center justify-between text-xs font-mono tabular-nums text-[#4A4D54] group-hover:text-[#111214] transition-colors">
                        <ScrambleText text={stage.label} />
                        <span>{stage.pct}</span>
                      </div>
                      <div className="h-[3px] w-full bg-[#D5D7D0] overflow-hidden">
                        <div
                          style={{ width: stage.pct }}
                          className="h-full bg-[#111214] group-hover:bg-[#FFE600] transition-all duration-300 origin-left"
                        />
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>
            </Reveal>

            <div className="lg:col-span-7 space-y-6">
              <Reveal delayMs={80} direction="right">
                <div className="p-6 sm:p-8 bg-white/80 border border-[#D0D2CB] chamfer-sm space-y-3">
                  <p className="text-xs font-mono text-[#5A5D64]">
                    <ScrambleText text="TRẢI NGHIỆM & CẢM NHẬN CÁ NHÂN" />
                  </p>
                  <p className="font-serif italic text-xl sm:text-2xl text-[#1A1C20] leading-relaxed">
                    “{SUMMARY_REFLECTION.personalExperience}”
                  </p>
                </div>
              </Reveal>

              {/* Highlights vs Challenges */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <Reveal delayMs={160}>
                  <div
                    onPointerMove={(e) => {
                      const r = e.currentTarget.getBoundingClientRect();
                      e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
                      e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
                    }}
                    className="spotlight-surface h-full p-6 bg-[#111214] text-white chamfer-sm space-y-3"
                  >
                    <div className="flex items-center justify-between text-xs font-mono text-[#FFE600]">
                      <ScrambleText text="ĐIỂM TÂM ĐẮC NHẤT" />
                      <span>+</span>
                    </div>
                    <p className="text-sm text-zinc-200 leading-relaxed">
                      {SUMMARY_REFLECTION.topHighlight}
                    </p>
                  </div>
                </Reveal>

                <Reveal delayMs={240}>
                  <div
                    onPointerMove={(e) => {
                      const r = e.currentTarget.getBoundingClientRect();
                      e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
                      e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
                    }}
                    className="spotlight-surface h-full p-6 bg-white/80 border border-[#C8CAC2] chamfer-sm space-y-3"
                  >
                    <div className="flex items-center justify-between text-xs font-mono text-[#111214]">
                      <ScrambleText text="THÁCH THỨC ĐÃ GẶP PHẢI" />
                      <span>△</span>
                    </div>
                    <p className="text-sm text-[#3A3D44] leading-relaxed">
                      {SUMMARY_REFLECTION.keyChallenge}
                    </p>
                  </div>
                </Reveal>
              </div>
            </div>
          </div>

          {/* Part B: Key Knowledge & Skills Learned (Interactive Animated Schematic Switcher) */}
          <div id="ky-nang" className="pt-14 border-t border-[#D5D7D0]">
            <Reveal>
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
                <div className="space-y-2">
                  <div className="flex items-center gap-2.5 text-xs font-mono text-[#4A4D54]">
                    <span className="inline-block w-2.5 h-2.5 bg-[#FFE600] border border-[#111214] animate-tactical-breathe" />
                    <ScrambleText text="KIẾN THỨC & KỸ NĂNG QUAN TRỌNG NHẤT ĐÃ HỌC ĐƯỢC" />
                  </div>
                  <KineticText
                    as="h3"
                    text="04 Năng lực Cốt lõi Đạt được"
                    className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#111214]"
                  />
                </div>
                <p className="text-sm text-[#4A4D54] max-w-md">
                  Nhấp vào từng kỹ năng để xem sơ đồ minh họa và giá trị cốt lõi
                  đã đúc kết qua môn học.
                </p>
              </div>
            </Reveal>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              <div className="lg:col-span-6 space-y-3">
                {SUMMARY_SKILLS.map((skill, idx) => {
                  const isActive = skill.index === activeSkill.index;
                  return (
                    <Reveal key={skill.index} delayMs={idx * 65} direction="left">
                      <button
                        type="button"
                        onClick={() => setActiveSkill(skill)}
                        className={`relative overflow-hidden w-full text-left p-5 border transition-all duration-200 cursor-pointer group ${
                          isActive
                            ? 'bg-[#111214] text-white border-[#111214] chamfer-sm translate-x-1'
                            : 'bg-[#F4F5F1]/90 text-[#111214] border-[#D0D2CB] hover:border-[#111214] hover:translate-x-1'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-4 mb-1.5">
                          <div className="flex items-baseline gap-3">
                            <span
                              className={`font-mono tabular-nums text-xs ${
                                isActive ? 'text-[#FFE600]' : 'text-[#5A5D64]'
                              }`}
                            >
                              {skill.index}.
                            </span>
                            <h4 className="font-display text-base sm:text-lg font-semibold">
                              <KineticText
                                as="span"
                                text={skill.title}
                                staggerMs={28}
                              />
                            </h4>
                          </div>
                          <span
                            className={`font-mono text-[11px] ${
                              isActive ? 'text-[#FFE600]' : 'text-[#6A6D75]'
                            }`}
                          >
                            <ScrambleText text={skill.code} />
                          </span>
                        </div>

                        <p
                          className={`text-sm leading-relaxed mb-2.5 ${
                            isActive ? 'text-zinc-300' : 'text-[#4A4D54]'
                          }`}
                        >
                          {skill.description}
                        </p>

                        <p
                          className={`text-xs font-mono ${
                            isActive ? 'text-[#FFE600]' : 'text-[#5A5D64]'
                          }`}
                        >
                          → {skill.highlight}
                        </p>
                      </button>
                    </Reveal>
                  );
                })}
              </div>

              {/* Animated Blueprint Panel */}
              <div
                onPointerMove={(e) => {
                  const r = e.currentTarget.getBoundingClientRect();
                  e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
                  e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
                }}
                className="lg:col-span-6 spotlight-surface chamfer-box bg-[#111214] text-white border border-[#111214] p-6 sm:p-8 flex flex-col justify-between min-h-[380px]"
              >
                <div className="flex items-center justify-between gap-4 border-b border-[#26282E] pb-4">
                  <div className="flex items-center gap-2 text-xs font-mono text-[#FFE600]">
                    <ScrambleText text={`NĂNG LỰC ${activeSkill.index}`} />
                    <span>·</span>
                    <ScrambleText text={activeSkill.code} />
                  </div>
                  <ScrambleText
                    text="SƠ ĐỒ TỔNG HỢP"
                    className="text-xs font-mono text-zinc-400"
                  />
                </div>

                <div
                  key={activeSkill.schematicMode}
                  className="flex-1 flex items-center justify-center py-6 animate-stage-swap"
                >
                  <svg
                    viewBox="0 0 420 260"
                    className="w-full max-w-md h-auto"
                    fill="none"
                    aria-hidden="true"
                  >
                    <rect
                      x="16"
                      y="16"
                      width="388"
                      height="228"
                      stroke="#282A30"
                      strokeWidth="1"
                    />
                    <line x1="210" y1="16" x2="210" y2="244" stroke="#222429" />
                    <line x1="16" y1="130" x2="404" y2="130" stroke="#222429" />

                    {activeSkill.schematicMode === 'silence' && (
                      <>
                        <rect
                          x="95"
                          y="55"
                          width="230"
                          height="150"
                          stroke="#52525B"
                          strokeWidth="1"
                        />
                        <rect
                          x="130"
                          y="82"
                          width="160"
                          height="96"
                          stroke="#FFE600"
                          strokeWidth="1.2"
                          strokeDasharray="6 6"
                        />
                        <line
                          x1="95"
                          y1="130"
                          x2="325"
                          y2="130"
                          stroke="#FFE600"
                          strokeWidth="1.5"
                          className="animate-signal-dash"
                        />
                        <circle cx="210" cy="130" r="5" fill="#FFE600" />
                      </>
                    )}

                    {activeSkill.schematicMode === 'spatial' && (
                      <>
                        <g className="animate-slow-orbit">
                          <circle
                            cx="210"
                            cy="130"
                            r="82"
                            stroke="#FFE600"
                            strokeWidth="1"
                            strokeDasharray="8 8"
                          />
                        </g>
                        <g className="animate-slow-orbit-reverse">
                          <polygon
                            points="210,64 268,165 152,165"
                            stroke="#E4E4E7"
                            strokeWidth="1.2"
                          />
                        </g>
                        <circle cx="210" cy="130" r="4" fill="#FFE600" />
                      </>
                    )}

                    {activeSkill.schematicMode === 'autonomous' && (
                      <>
                        <path
                          d="M52 185 L120 185 L160 95 L250 95 L295 160 L368 72"
                          stroke="#FFE600"
                          strokeWidth="1.6"
                          className="animate-signal-dash"
                        />
                        <circle cx="120" cy="185" r="4" fill="#F4F4F5" />
                        <circle cx="160" cy="95" r="4" fill="#FFE600" />
                        <circle cx="250" cy="95" r="4" fill="#F4F4F5" />
                        <circle cx="295" cy="160" r="4" fill="#F4F4F5" />
                        <circle cx="368" cy="72" r="5" fill="#FFE600" />
                      </>
                    )}

                    {activeSkill.schematicMode === 'optics' && (
                      <>
                        <polygon
                          points="210,50 280,130 210,210 140,130"
                          stroke="#E4E4E7"
                          strokeWidth="1.2"
                        />
                        <line
                          x1="44"
                          y1="130"
                          x2="140"
                          y2="130"
                          stroke="#FFE600"
                          strokeWidth="1.8"
                          className="animate-signal-dash"
                        />
                        <line
                          x1="280"
                          y1="130"
                          x2="376"
                          y2="88"
                          stroke="#FFE600"
                          strokeWidth="1.2"
                        />
                        <line
                          x1="280"
                          y1="130"
                          x2="376"
                          y2="172"
                          stroke="#94A3B8"
                          strokeWidth="1.2"
                        />
                        <circle cx="210" cy="130" r="4" fill="#FFE600" />
                      </>
                    )}
                  </svg>
                </div>

                <div className="pt-4 border-t border-[#26282E] flex items-center justify-between text-xs font-mono text-zinc-400">
                  <span className="truncate max-w-[70%]">{activeSkill.title}</span>
                  <ScrambleText
                    text="ĐÃ HOÀN THÀNH"
                    className="text-[#FFE600]"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
