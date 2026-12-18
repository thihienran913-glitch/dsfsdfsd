import React, { useEffect, useState } from 'react';
import { Check, X } from 'lucide-react';

interface InquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const PROJECT_SCOPES = [
  'Góp ý Bài tập & Sản phẩm',
  'Trao đổi Kỹ năng Số & AI',
  'Hợp tác Dự án Nhóm',
  'Chia sẻ Tài liệu Học tập',
];

export const InquiryModal: React.FC<InquiryModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [scope, setScope] = useState(PROJECT_SCOPES[0]);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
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
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('Vui lòng điền đầy đủ họ tên, email và mô tả ngắn về dự án.');
      return;
    }
    if (!email.includes('@')) {
      setError('Địa chỉ email chưa hợp lệ.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  const handleResetAndClose = () => {
    setSubmitted(false);
    setName('');
    setEmail('');
    setMessage('');
    setError('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="inquiry-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-xl border border-[#2C2E35] bg-[#101114] text-[#F4F4F5] p-6 sm:p-8 shadow-2xl animate-modal-enter chamfer-box"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-5 border-b border-[#26282E]">
          <div className="space-y-1.5">
            <p className="text-xs font-mono text-[#FFE600]">
              HỢP TÁC &amp; TƯ VẤN KỸ THUẬT
            </p>
            <h2
              id="inquiry-modal-title"
              className="font-display text-2xl font-bold text-white tracking-tight"
            >
              Khởi tạo cuộc trao đổi
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng biểu mẫu liên hệ"
            className="inline-flex items-center justify-center w-10 h-10 border border-[#2E3038] text-zinc-300 hover:text-[#111214] hover:bg-[#FFE600] hover:border-[#FFE600] transition-colors cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {submitted ? (
          <div className="py-10 text-center space-y-5">
            <div className="mx-auto w-12 h-12 bg-[#FFE600] text-[#111214] flex items-center justify-center chamfer-sm">
              <Check className="w-6 h-6" />
            </div>
            <div className="space-y-2 max-w-md mx-auto">
              <h3 className="font-display text-xl font-semibold text-white">
                Thông điệp đã được ghi nhận
              </h3>
              <p className="text-sm text-zinc-400 leading-relaxed">
                Cảm ơn {name}. Tôi sẽ xem xét tài liệu về lĩnh vực{' '}
                <span className="text-zinc-200">{scope}</span> và phản hồi tới{' '}
                <span className="text-zinc-200">{email}</span> trong vòng 48 giờ.
              </p>
            </div>
            <button
              type="button"
              onClick={handleResetAndClose}
              className="px-6 py-2.5 text-xs font-semibold text-[#111214] bg-[#FFE600] hover:bg-[#F0D800] chamfer-sm transition-colors cursor-pointer"
            >
              Hoàn tất
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 space-y-5" noValidate>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label
                  htmlFor="inquiry-name"
                  className="block text-xs font-mono text-zinc-400"
                >
                  HỌ VÀ TÊN
                </label>
                <input
                  id="inquiry-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Minh Trần"
                  className="w-full px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-600 bg-[#17181D] border border-[#2C2E35] focus:outline-none focus:border-[#FFE600] transition-colors"
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="inquiry-email"
                  className="block text-xs font-mono text-zinc-400"
                >
                  EMAIL LIÊN HỆ
                </label>
                <input
                  id="inquiry-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="minh@studio.vn"
                  className="w-full px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-600 bg-[#17181D] border border-[#2C2E35] focus:outline-none focus:border-[#FFE600] transition-colors"
                />
              </div>
            </div>

            <div className="space-y-2">
              <span className="block text-xs font-mono text-zinc-400">
                LĨNH VỰC TRỌNG TÂM
              </span>
              <div className="grid grid-cols-2 gap-2">
                {PROJECT_SCOPES.map((item) => {
                  const selected = scope === item;
                  return (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setScope(item)}
                      className={`px-3 py-2 text-xs font-medium border text-left transition-colors cursor-pointer truncate ${
                        selected
                          ? 'bg-[#FFE600] text-[#111214] border-[#FFE600] font-semibold'
                          : 'bg-[#17181D] text-zinc-400 border-[#2C2E35] hover:text-zinc-200'
                      }`}
                    >
                      {item}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="inquiry-message"
                className="block text-xs font-mono text-zinc-400"
              >
                BỐI CẢNH DỰ ÁN &amp; THỜI GIAN DỰ KIẾN
              </label>
              <textarea
                id="inquiry-message"
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Mô tả ngắn mục tiêu kiến trúc, sản phẩm hoặc vấn đề bạn muốn giải quyết..."
                className="w-full px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-600 bg-[#17181D] border border-[#2C2E35] focus:outline-none focus:border-[#FFE600] transition-colors resize-none"
              />
            </div>

            {error && (
              <p role="alert" className="text-xs text-[#FFE600]">
                {error}
              </p>
            )}

            <div className="pt-2 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2.5 text-xs font-medium text-zinc-400 hover:text-white transition-colors cursor-pointer"
              >
                Hủy
              </button>
              <button
                type="submit"
                className="px-6 py-2.5 text-xs font-semibold text-[#111214] bg-[#FFE600] hover:bg-[#F0D800] chamfer-sm transition-colors cursor-pointer"
              >
                Gửi yêu cầu
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
