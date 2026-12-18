import React, { useState } from 'react';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { KineticText } from './KineticText';
import { MagneticButton } from './MagneticButton';
import { ScrambleText } from './ScrambleText';

interface ContactFooterProps {
  onOpenInquiry: () => void;
}

export const ContactFooter: React.FC<ContactFooterProps> = ({
  onOpenInquiry,
}) => {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText('khang.vu@student.edu.vn');
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    }
  };

  return (
    <footer
      id="ket-noi"
      className="bg-[#101114]/95 text-[#F4F4F5] endfield-grid-dark border-t border-[#26282E]"
    >
      {/* Signature Top Hazard Trim */}
      <div className="w-full h-2 hazard-stripe" aria-hidden="true" />

      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 pt-20 pb-12">
        {/* Direct Transmission Strip */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-16 border-b border-[#26282E] items-end">
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center gap-2.5 text-xs font-mono text-[#FFE600]">
              <span className="inline-block w-2.5 h-2.5 bg-[#FFE600] animate-tactical-breathe" />
              <ScrambleText text="CHIA SẺ & PHẢN HỒI HỒ SƠ HỌC TẬP · 2026" />
            </div>
            <KineticText
              as="h2"
              text="Sẵn sàng trao đổi, chia sẻ sản phẩm và tiếp nhận góp ý chuyên môn."
              className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white text-balance leading-[1.08]"
            />
          </div>

          <div className="lg:col-span-5 flex flex-wrap items-center lg:justify-end gap-4">
            <MagneticButton
              type="button"
              onClick={onOpenInquiry}
              className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-[#111214] bg-[#FFE600] hover:bg-[#F0D800] chamfer-sm transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>Gửi nhận xét / Kết nối</span>
              <ArrowUpRight className="w-4 h-4" />
            </MagneticButton>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-2 px-4 py-3.5 text-sm font-mono text-zinc-200 hover:text-white bg-[#17181D] border border-[#2E3038] hover:border-[#FFE600] chamfer-sm transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              {copiedEmail ? (
                <>
                  <Check className="w-4 h-4 text-[#FFE600]" />
                  <span>Đã sao chép email</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 text-zinc-400" />
                  <span>khang.vu@student.edu.vn</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Quiet Copyright & Navigation Footer */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 text-xs text-zinc-400">
          <div className="flex flex-wrap items-center gap-2 font-mono">
            <ScrambleText
              text="Vũ Minh Khang"
              className="text-white font-semibold"
            />
            <span aria-hidden="true">·</span>
            <span>© 2026 Portfolio Kỹ năng Số</span>
            <span aria-hidden="true">·</span>
            <span>06 Bài tập Học phần</span>
          </div>

          <div className="flex flex-wrap items-center gap-6">
            <a
              href="#gioi-thieu"
              className="hover:text-[#FFE600] transition-colors whitespace-nowrap"
            >
              <ScrambleText text="Giới thiệu" />
            </a>
            <a
              href="#du-an"
              className="hover:text-[#FFE600] transition-colors whitespace-nowrap"
            >
              <ScrambleText text="Dự án" />
            </a>
            <a
              href="#tong-ket"
              className="hover:text-[#FFE600] transition-colors whitespace-nowrap"
            >
              <ScrambleText text="Tổng kết" />
            </a>
            <a
              href="#ky-nang"
              className="hover:text-[#FFE600] transition-colors whitespace-nowrap"
            >
              <ScrambleText text="Kỹ năng" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
