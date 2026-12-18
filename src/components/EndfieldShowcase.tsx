import React, { useMemo, useState } from 'react';
import {
  ArrowUpRight,
  ExternalLink,
  FileText,
  Image as ImageIcon,
  Maximize2,
  Video,
} from 'lucide-react';
import {
  PROJECT_CATEGORIES,
  PROJECTS,
  ProjectCategory,
  ProjectItem,
} from '../data/portfolioData';
import { AnimatedMetric } from './AnimatedMetric';
import { KineticText } from './KineticText';
import { MagneticButton } from './MagneticButton';
import { ResilientImage } from './ResilientImage';
import { Reveal } from './Reveal';
import { ScrambleText } from './ScrambleText';

interface EndfieldShowcaseProps {
  onSelectProject: (project: ProjectItem) => void;
}

export const EndfieldShowcase: React.FC<EndfieldShowcaseProps> = ({
  onSelectProject,
}) => {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('Tất cả');

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'Tất cả') return PROJECTS;
    return PROJECTS.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  const handleSpotlightMove = (e: React.PointerEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  const renderAttachmentIcon = (type: 'pdf' | 'image' | 'video') => {
    if (type === 'pdf') return <FileText className="w-4 h-4 text-[#FFE600] shrink-0" />;
    if (type === 'video') return <Video className="w-4 h-4 text-[#FFE600] shrink-0" />;
    return <ImageIcon className="w-4 h-4 text-[#FFE600] shrink-0" />;
  };

  return (
    <section
      id="du-an"
      className="relative py-20 sm:py-28 bg-[#101114]/95 text-[#F4F4F5] endfield-grid-dark border-b border-[#26282E]"
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
        {/* Section Header + Filter Tabs */}
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14">
            <div className="space-y-3 max-w-2xl">
              <div className="flex items-center gap-2.5 text-xs font-mono text-[#FFE600]">
                <span className="inline-block w-2.5 h-2.5 bg-[#FFE600] animate-tactical-breathe" />
                <ScrambleText text="02 · TRANG DỰ ÁN · HIỂN THỊ TRỰC TIẾP 06 BÀI TẬP" />
              </div>
              <KineticText
                as="h2"
                text="Danh mục Bài tập & Sản phẩm Đã hoàn thành"
                className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white text-balance"
              />
            </div>

            <div
              role="tablist"
              aria-label="Lọc bài tập theo chuyên đề"
              className="flex flex-wrap items-center gap-1.5 p-1 bg-[#18191E] border border-[#2C2E35] chamfer-sm self-start lg:self-auto"
            >
              {PROJECT_CATEGORIES.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(category)}
                    className={`px-3.5 py-2 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#FFE600] ${
                      isActive
                        ? 'bg-[#FFE600] text-[#111214] font-semibold'
                        : 'text-zinc-400 hover:text-white'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        {/* All 6 Exercises Visible Immediately Without Clicking, With Full Animation */}
        <div className="space-y-10">
          {filteredProjects.map((project, idx) => (
            <Reveal
              key={project.id}
              delayMs={idx * 75}
              direction={idx % 2 === 0 ? 'left' : 'right'}
            >
              <article
                onPointerMove={handleSpotlightMove}
                className="spotlight-surface chamfer-box bg-[#15161B] border border-[#2B2D35] hover:border-[#FFE600]/75 transition-all duration-300 overflow-hidden group"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                  {/* Left Visual Column: Title-Matched Animated Artwork */}
                  <div
                    onClick={() => onSelectProject(project)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        onSelectProject(project);
                      }
                    }}
                    aria-label={`Xem chi tiết ${project.title}`}
                    className="lg:col-span-5 relative border-b lg:border-b-0 lg:border-r border-[#26282E] bg-[#0B0C0F] overflow-hidden cursor-pointer focus-visible:outline-2 focus-visible:outline-[#FFE600]"
                  >
                    <div className="relative w-full h-full min-h-[270px]">
                      <ResilientImage
                        src={project.image}
                        alt={project.title}
                        title={project.title}
                        index={project.index}
                        aspectClassName="w-full h-full aspect-[4/3] lg:aspect-auto"
                        className="lg:absolute lg:inset-0"
                      />

                      {/* Animated Orbital Vector Overlay */}
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 200 200"
                        className="pointer-events-none absolute right-4 bottom-10 w-24 h-24 opacity-55 group-hover:opacity-90 transition-opacity duration-300"
                        fill="none"
                      >
                        <g className="animate-slow-orbit">
                          <circle
                            cx="100"
                            cy="100"
                            r="74"
                            stroke="#FFE600"
                            strokeWidth="1"
                            strokeDasharray="6 8"
                          />
                        </g>
                        <g className="animate-slow-orbit-reverse">
                          <circle
                            cx="100"
                            cy="100"
                            r="48"
                            stroke="#F4F4F5"
                            strokeWidth="0.75"
                            strokeDasharray="14 10"
                          />
                        </g>
                        <line x1="100" y1="88" x2="100" y2="112" stroke="#FFE600" strokeWidth="1" />
                        <line x1="88" y1="100" x2="112" y2="100" stroke="#FFE600" strokeWidth="1" />
                      </svg>

                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#15161B]/90 via-transparent to-black/25"
                      />

                      {/* Subtle Bottom Caption */}
                      <div className="pointer-events-none absolute inset-x-4 bottom-3 flex items-center justify-between gap-3 text-[11px] font-mono text-zinc-300">
                        <span className="truncate">{project.assignmentTag}</span>
                        <span className="text-[#FFE600] whitespace-nowrap shrink-0 opacity-85 group-hover:opacity-100">
                          XEM SẢN PHẨM →
                        </span>
                      </div>
                    </div>

                    {/* Floating Exercise Code Badge */}
                    <div className="pointer-events-none absolute top-4 left-4 px-2.5 py-1 bg-[#101114]/90 border border-[#2C2E35] text-xs font-mono tabular-nums text-[#FFE600]">
                      <ScrambleText text={project.code} />
                    </div>
                  </div>

                  {/* Right Information Column: Always Visible Objective, Process & Attachments */}
                  <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-6">
                    <div className="space-y-5">
                      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                        <div className="space-y-1.5">
                          <div className="flex flex-wrap items-center gap-2 text-xs font-mono tabular-nums text-zinc-400">
                            <span className="text-[#FFE600]">{project.index}</span>
                            <span aria-hidden="true">·</span>
                            <ScrambleText
                              text={project.category}
                              className="font-sans"
                            />
                            <span aria-hidden="true">·</span>
                            <ScrambleText text={project.readTime} />
                          </div>
                          <KineticText
                            as="h3"
                            text={project.title}
                            delayMs={50}
                            staggerMs={32}
                            className="font-display text-xl sm:text-2xl font-bold text-white tracking-tight text-balance group-hover:text-[#FFE600] transition-colors duration-200"
                          />
                        </div>

                        <MagneticButton
                          type="button"
                          strength={0.2}
                          onClick={() => onSelectProject(project)}
                          className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-[#111214] bg-[#FFE600] hover:bg-[#F0D800] chamfer-sm transition-colors cursor-pointer whitespace-nowrap shrink-0 self-start"
                        >
                          <Maximize2 className="w-3.5 h-3.5" />
                          <span>Mở chi tiết &amp; Thêm tệp</span>
                        </MagneticButton>
                      </div>

                      {/* Visible Objective & Process Grid */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                        <div className="p-4 bg-[#101115] border border-[#25272E] space-y-1.5">
                          <p className="text-[11px] font-mono text-[#FFE600]">
                            <ScrambleText text="MỤC TIÊU BÀI TẬP" />
                          </p>
                          <p className="text-zinc-300 leading-relaxed">
                            {project.objective}
                          </p>
                        </div>

                        <div className="p-4 bg-[#101115] border border-[#25272E] space-y-1.5">
                          <p className="text-[11px] font-mono text-[#FFE600]">
                            <ScrambleText text="TÓM TẮT QUÁ TRÌNH THỰC HIỆN" />
                          </p>
                          <p className="text-zinc-300 leading-relaxed">
                            {project.processSummary}
                          </p>
                        </div>
                      </div>

                      {/* Visible Final Attachments Strip */}
                      <div className="space-y-2">
                        <p className="text-[11px] font-mono text-zinc-400">
                          <ScrambleText text="SẢN PHẨM CUỐI CÙNG ĐÍNH KÈM" />
                        </p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          {project.attachments.map((att) =>
                            att.url ? (
                              <a
                                key={att.id}
                                href={att.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-3 bg-[#1B1D24] hover:bg-[#232630] border border-[#2D3038] hover:border-[#FFE600] transition-colors flex items-center justify-between gap-3"
                              >
                                <div className="flex items-center gap-3 min-w-0">
                                  {renderAttachmentIcon(att.type)}
                                  <div className="min-w-0">
                                    <p className="text-xs font-medium text-white truncate">
                                      {att.label}
                                    </p>
                                    <p className="text-[11px] font-mono text-zinc-400 truncate">
                                      {att.fileName}
                                    </p>
                                  </div>
                                </div>
                                <ExternalLink className="w-3.5 h-3.5 text-[#FFE600] shrink-0" />
                              </a>
                            ) : (
                              <button
                                key={att.id}
                                type="button"
                                onClick={() => onSelectProject(project)}
                                className="p-3 bg-[#1B1D24] hover:bg-[#232630] border border-[#2D3038] hover:border-[#FFE600] text-left transition-colors cursor-pointer flex items-center justify-between gap-3"
                              >
                                <div className="flex items-center gap-3 min-w-0">
                                  {renderAttachmentIcon(att.type)}
                                  <div className="min-w-0">
                                    <p className="text-xs font-medium text-white truncate">
                                      {att.label}
                                    </p>
                                    <p className="text-[11px] font-mono text-zinc-400 truncate">
                                      {att.fileName}
                                    </p>
                                  </div>
                                </div>
                                <ArrowUpRight className="w-3.5 h-3.5 text-zinc-400 shrink-0" />
                              </button>
                            )
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Animated Metrics Strip Per Exercise */}
                    <div className="pt-4 border-t border-[#26282E] grid grid-cols-3 gap-4">
                      {project.outcomes.map((outcome, oIdx) => (
                        <AnimatedMetric
                          key={`${project.id}-${outcome.label}`}
                          value={outcome.metric}
                          label={outcome.label}
                          delayMs={oIdx * 70}
                          dark
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
