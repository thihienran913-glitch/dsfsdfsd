import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  ExternalLink,
  FileText,
  Image as ImageIcon,
  Plus,
  Video,
  X,
} from 'lucide-react';
import {
  DeliverableAttachment,
  PROJECTS,
  ProjectItem,
} from '../data/portfolioData';
import { ResilientImage } from './ResilientImage';

interface ProjectLightboxModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onSelectProject: (project: ProjectItem) => void;
}

type ModalTab = 'overview' | 'attachments' | 'learnings';

const STORAGE_KEY = 'endfield_custom_attachments_v1';

export const ProjectLightboxModal: React.FC<ProjectLightboxModalProps> = ({
  project,
  onClose,
  onSelectProject,
}) => {
  const [activeTab, setActiveTab] = useState<ModalTab>('overview');
  const [customAttachments, setCustomAttachments] = useState<
    Record<string, DeliverableAttachment[]>
  >({});
  const [selectedAttachmentId, setSelectedAttachmentId] = useState<string>('');
  const [showAddForm, setShowAddForm] = useState(false);
  const [newLabel, setNewLabel] = useState('');
  const [newType, setNewType] = useState<'pdf' | 'image' | 'video'>('pdf');
  const [newUrl, setNewUrl] = useState('');

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        setCustomAttachments(JSON.parse(saved));
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  useEffect(() => {
    setActiveTab('overview');
    setShowAddForm(false);
    if (project && project.attachments.length > 0) {
      setSelectedAttachmentId(project.attachments[0].id);
    }
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [project, onClose]);

  if (!project) return null;

  const currentIdx = PROJECTS.findIndex((p) => p.id === project.id);
  const nextProject = PROJECTS[(currentIdx + 1) % PROJECTS.length];

  const allAttachments = [
    ...project.attachments,
    ...(customAttachments[project.id] ?? []),
  ];

  const activeAttachment =
    allAttachments.find((a) => a.id === selectedAttachmentId) ??
    allAttachments[0];

  const handleAddAttachment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newLabel.trim() || !newUrl.trim()) return;

    const created: DeliverableAttachment = {
      id: `custom-${Date.now()}`,
      type: newType,
      label: newLabel.trim(),
      fileName: newUrl.trim().split('/').pop() || 'Tep_dinh_kem_ca_nhan',
      url: newUrl.trim(),
      previewImage: newType === 'image' ? newUrl.trim() : undefined,
      summaryNote: 'Sản phẩm cá nhân được bổ sung bởi chủ sở hữu Portfolio.',
    };

    const nextMap = {
      ...customAttachments,
      [project.id]: [...(customAttachments[project.id] ?? []), created],
    };
    setCustomAttachments(nextMap);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(nextMap));
    } catch {
      // ignore storage errors
    }

    setSelectedAttachmentId(created.id);
    setNewLabel('');
    setNewUrl('');
    setShowAddForm(false);
  };

  const renderIcon = (type: 'pdf' | 'image' | 'video') => {
    if (type === 'pdf') return <FileText className="w-4 h-4 text-[#FFE600]" />;
    if (type === 'video') return <Video className="w-4 h-4 text-[#FFE600]" />;
    return <ImageIcon className="w-4 h-4 text-[#FFE600]" />;
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8 bg-black/85 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-5xl max-h-[90vh] overflow-y-auto border border-[#2C2E35] bg-[#101114] text-[#F4F4F5] shadow-2xl animate-modal-enter chamfer-box"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Sticky Top Bar inside Modal */}
        <div className="sticky top-0 z-20 flex items-center justify-between gap-4 px-6 py-4 bg-[#101114]/95 backdrop-blur-md border-b border-[#26282E]">
          <div className="flex items-center gap-2 text-xs text-zinc-400 font-mono tabular-nums truncate">
            <span className="text-[#FFE600]">{project.code}</span>
            <span aria-hidden="true">·</span>
            <span className="font-sans">{project.category}</span>
            <span aria-hidden="true">·</span>
            <span>{allAttachments.length} sản phẩm đính kèm</span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng cửa sổ chi tiết bài tập"
            className="inline-flex items-center justify-center w-10 h-10 border border-[#2E3038] text-zinc-300 hover:text-[#111214] hover:bg-[#FFE600] hover:border-[#FFE600] transition-colors cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-[#FFE600]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* High-Resolution Animated Visual Frame */}
        <div className="border-b border-[#26282E]">
          <ResilientImage
            src={project.image}
            alt={project.title}
            title={project.title}
            index={project.index}
            aspectClassName="aspect-[16/8]"
          />
        </div>

        {/* Body Content */}
        <div className="p-6 sm:p-10 space-y-8">
          <div className="space-y-2">
            <h2
              id="lightbox-title"
              className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight text-balance"
            >
              {project.title}
            </h2>
            <p className="text-sm sm:text-base text-zinc-300 leading-relaxed max-w-3xl">
              {project.subtitle}
            </p>
          </div>

          {/* Interactive Tabs */}
          <div
            role="tablist"
            aria-label="Chi tiết bài tập"
            className="flex flex-wrap items-center gap-1 p-1 bg-[#18191E] border border-[#2C2E35] w-fit"
          >
            {[
              { id: 'overview', label: 'Mục tiêu & Quá trình' },
              { id: 'attachments', label: 'Sản phẩm đính kèm' },
              { id: 'learnings', label: 'Kiến thức trọng tâm' },
            ].map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(tab.id as ModalTab)}
                  className={`px-4 py-2 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'bg-[#FFE600] text-[#111214] font-semibold'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Tab Panels with kinetic transition */}
          <div key={activeTab} className="min-h-[180px] animate-stage-swap">
            {activeTab === 'overview' && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-7 space-y-5">
                  <div className="p-5 bg-[#15161B] border border-[#26282E] space-y-2 animate-item-glide">
                    <p className="text-xs font-mono text-[#FFE600]">
                      MỤC TIÊU BÀI TẬP
                    </p>
                    <p className="text-sm sm:text-base text-zinc-200 leading-relaxed">
                      {project.objective}
                    </p>
                  </div>

                  <div
                    style={{ animationDelay: '70ms' }}
                    className="p-5 bg-[#15161B] border border-[#26282E] space-y-2 animate-item-glide"
                  >
                    <p className="text-xs font-mono text-[#FFE600]">
                      TÓM TẮT QUÁ TRÌNH THỰC HIỆN
                    </p>
                    <p className="text-sm sm:text-base text-zinc-200 leading-relaxed">
                      {project.processSummary}
                    </p>
                  </div>
                </div>

                <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4 border-t lg:border-t-0 lg:border-l border-[#26282E] pt-6 lg:pt-0 lg:pl-8">
                  {project.outcomes.map((outcome, idx) => (
                    <div
                      key={outcome.label}
                      style={{ animationDelay: `${idx * 65}ms` }}
                      className="space-y-1 animate-item-glide"
                    >
                      <p className="font-display text-2xl font-bold text-[#FFE600] tabular-nums">
                        {outcome.metric}
                      </p>
                      <p className="text-xs text-zinc-400">{outcome.label}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'attachments' && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                  {/* Attachment List */}
                  <div className="lg:col-span-5 space-y-2.5">
                    {allAttachments.map((att, idx) => {
                      const isPicked = activeAttachment?.id === att.id;
                      return (
                        <button
                          key={att.id}
                          type="button"
                          onClick={() => setSelectedAttachmentId(att.id)}
                          style={{ animationDelay: `${idx * 55}ms` }}
                          className={`w-full p-4 border text-left transition-colors cursor-pointer flex items-center gap-3 animate-item-glide ${
                            isPicked
                              ? 'bg-[#1C1E24] border-[#FFE600] text-white'
                              : 'bg-[#15161B] border-[#26282E] text-zinc-300 hover:border-zinc-500'
                          }`}
                        >
                          {renderIcon(att.type)}
                          <div className="min-w-0">
                            <p className="text-sm font-medium truncate">
                              {att.label}
                            </p>
                            <p className="text-xs font-mono text-zinc-400 truncate">
                              {att.fileName}
                            </p>
                          </div>
                        </button>
                      );
                    })}

                    <button
                      type="button"
                      onClick={() => setShowAddForm((prev) => !prev)}
                      className="w-full p-3 border border-dashed border-zinc-700 hover:border-[#FFE600] text-xs font-mono text-zinc-400 hover:text-[#FFE600] transition-colors cursor-pointer flex items-center justify-center gap-2"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Gắn thêm tệp / đường link cá nhân</span>
                    </button>
                  </div>

                  {/* Attachment Previewer */}
                  <div className="lg:col-span-7 p-6 bg-[#15161B] border border-[#26282E] space-y-4">
                    {showAddForm ? (
                      <form onSubmit={handleAddAttachment} className="space-y-4">
                        <p className="text-xs font-mono text-[#FFE600]">
                          BỔ SUNG SẢN PHẨM ĐÍNH KÈM (LƯU TRỰC TIẾP TRÊN TRÌNH DUYỆT)
                        </p>
                        <div className="grid grid-cols-3 gap-2">
                          {(['pdf', 'image', 'video'] as const).map((t) => (
                            <button
                              key={t}
                              type="button"
                              onClick={() => setNewType(t)}
                              className={`py-2 text-xs font-mono border cursor-pointer ${
                                newType === t
                                  ? 'bg-[#FFE600] text-[#111214] border-[#FFE600] font-semibold'
                                  : 'bg-[#101114] text-zinc-400 border-[#2C2E35]'
                              }`}
                            >
                              {t.toUpperCase()}
                            </button>
                          ))}
                        </div>
                        <input
                          type="text"
                          value={newLabel}
                          onChange={(e) => setNewLabel(e.target.value)}
                          placeholder="Tên sản phẩm (vd: Báo cáo PDF nhóm 3)"
                          className="w-full px-3.5 py-2.5 text-sm bg-[#101114] border border-[#2C2E35] text-white focus:outline-none focus:border-[#FFE600]"
                        />
                        <input
                          type="url"
                          value={newUrl}
                          onChange={(e) => setNewUrl(e.target.value)}
                          placeholder="Đường link Google Drive, YouTube, hoặc ảnh..."
                          className="w-full px-3.5 py-2.5 text-sm bg-[#101114] border border-[#2C2E35] text-white focus:outline-none focus:border-[#FFE600]"
                        />
                        <div className="flex items-center justify-end gap-3">
                          <button
                            type="button"
                            onClick={() => setShowAddForm(false)}
                            className="px-3 py-2 text-xs text-zinc-400 hover:text-white cursor-pointer"
                          >
                            Hủy
                          </button>
                          <button
                            type="submit"
                            className="px-4 py-2 text-xs font-semibold text-[#111214] bg-[#FFE600] hover:bg-[#F0D800] chamfer-sm cursor-pointer"
                          >
                            Lưu sản phẩm
                          </button>
                        </div>
                      </form>
                    ) : activeAttachment ? (
                      <div className="space-y-4">
                        <div className="flex items-center justify-between gap-4 border-b border-[#26282E] pb-3">
                          <div className="flex items-center gap-2 text-xs font-mono text-[#FFE600]">
                            {renderIcon(activeAttachment.type)}
                            <span>{activeAttachment.type.toUpperCase()} PREVIEW</span>
                          </div>
                          <span className="text-xs font-mono text-zinc-400 truncate max-w-[220px]">
                            {activeAttachment.fileName}
                          </span>
                        </div>

                        {activeAttachment.previewImage && (
                          <div className="overflow-hidden border border-[#26282E]">
                            <ResilientImage
                              src={activeAttachment.previewImage}
                              alt={activeAttachment.label}
                              title={activeAttachment.label}
                              aspectClassName="aspect-[16/9]"
                            />
                          </div>
                        )}

                        <p className="text-sm text-zinc-300 leading-relaxed">
                          {activeAttachment.summaryNote}
                        </p>

                        {activeAttachment.url && (
                          <a
                            href={activeAttachment.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-[#111214] bg-[#FFE600] hover:bg-[#F0D800] chamfer-sm transition-colors"
                          >
                            <span>Mở đường link sản phẩm</span>
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        )}
                      </div>
                    ) : null}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'learnings' && (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 border-t border-[#26282E] pt-4">
                {project.keyLearnings.map((item, idx) => (
                  <div
                    key={item.label}
                    style={{ animationDelay: `${idx * 60}ms` }}
                    className="p-4 bg-[#15161B] border border-[#26282E] flex flex-col gap-1.5 animate-item-glide"
                  >
                    <span className="text-xs text-zinc-500">{item.label}</span>
                    <span className="text-sm text-zinc-100 font-mono tabular-nums">
                      {item.value}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Next Exercise Navigation */}
          <div className="pt-6 border-t border-[#26282E] flex items-center justify-between gap-4">
            <span className="text-xs font-mono text-zinc-500">
              CHUYỂN TIẾP BÀI TẬP
            </span>
            <button
              type="button"
              onClick={() => onSelectProject(nextProject)}
              className="inline-flex items-center gap-2 text-sm font-medium text-zinc-100 hover:text-[#FFE600] transition-colors cursor-pointer"
            >
              <span>Tiếp theo: {nextProject.title}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
