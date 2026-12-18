import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { MagneticButton } from './MagneticButton';
import { ScrambleText } from './ScrambleText';

interface NavbarProps {
  onOpenInquiry: () => void;
}

const NAV_LINKS = [
  { href: '#gioi-thieu', label: 'Giới thiệu' },
  { href: '#du-an', label: 'Dự án' },
  { href: '#tong-ket', label: 'Tổng kết' },
  { href: '#ky-nang', label: 'Kỹ năng' },
];

export const Navbar: React.FC<NavbarProps> = ({ onOpenInquiry }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const updateProgress = () => {
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const ratio = docHeight > 0 ? window.scrollY / docHeight : 0;
      setScrollProgress(Math.min(1, Math.max(0, ratio)));
    };

    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
    };
  }, []);

  return (
    <header className="sticky top-0 z-40 w-full bg-[#F1F2EE]/90 backdrop-blur-md border-b border-[#D5D7D0]">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-element Brand Wordmark */}
        <a
          href="#top"
          className="font-display text-lg font-bold tracking-tight text-[#111214] hover:opacity-75 transition-opacity whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#111214]"
        >
          <ScrambleText text="Khang Vũ" delayMs={60} />
        </a>

        {/* Zone 2: 4 Concise Single-Line Navigation Links */}
        <nav
          aria-label="Điều hướng chính"
          className="hidden md:flex items-center gap-8 text-sm font-medium text-[#4A4D54]"
        >
          {NAV_LINKS.map((item, idx) => (
            <a
              key={item.href}
              href={item.href}
              className="relative py-1 hover:text-[#111214] transition-colors duration-150 whitespace-nowrap shrink-0 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-full after:h-[2px] after:bg-[#111214] after:scale-x-0 hover:after:scale-x-100 after:origin-left after:transition-transform after:duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#111214]"
            >
              <ScrambleText text={item.label} delayMs={120 + idx * 50} />
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 Primary Chamfered Action + Mobile Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <MagneticButton
            type="button"
            strength={0.22}
            onClick={onOpenInquiry}
            className="hidden md:inline-flex items-center justify-center px-5 py-2.5 text-xs font-semibold tracking-wide text-[#111214] bg-[#FFE600] hover:bg-[#F2DA00] chamfer-sm transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111214]"
          >
            Kết nối
          </MagneticButton>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Đóng menu điều hướng' : 'Mở menu điều hướng'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 text-[#111214] border border-[#C8CAC3] bg-white/70 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#111214]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Scroll-linked razor-thin progress rail (compositor scaleX) */}
      <div
        aria-hidden="true"
        className="h-[2px] w-full bg-transparent overflow-hidden"
      >
        <div
          style={{ transform: `scaleX(${scrollProgress})` }}
          className="h-full w-full bg-[#111214] origin-left transition-transform duration-75 ease-out"
        />
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[#D5D7D0] bg-[#F1F2EE] px-5 py-5 space-y-4">
          <nav aria-label="Điều hướng di động" className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="py-2.5 text-base font-medium text-[#2A2C32] hover:text-[#111214] border-b border-[#DCDED8] transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenInquiry();
            }}
            className="w-full py-3 px-4 text-sm font-semibold text-[#111214] bg-[#FFE600] hover:bg-[#F2DA00] chamfer-sm transition-colors cursor-pointer"
          >
            Kết nối
          </button>
        </div>
      )}
    </header>
  );
};
