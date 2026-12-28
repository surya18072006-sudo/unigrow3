import { useEffect } from 'react';
import { Calendar, Clock, User, X } from 'lucide-react';
import { BlogArticle } from '../data/catalog';
import { SafeImage } from './SafeImage';

interface ArticleModalProps {
  article: BlogArticle | null;
  onClose: () => void;
  onOpenEstimate: (topic?: string) => void;
}

export function ArticleModal({
  article,
  onClose,
  onOpenEstimate,
}: ArticleModalProps) {
  useEffect(() => {
    if (!article) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [article, onClose]);

  if (!article) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0E1E17]/70 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="article-modal-title"
      onClick={onClose}
    >
      <div
        className="animate-modal-enter relative w-full max-w-2xl max-h-[88vh] overflow-y-auto bg-white rounded-2xl border border-[#E0E5DE] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className={`relative ${article.image ? 'h-56 sm:h-72 bg-[#E8EDE9]' : 'h-48 sm:h-56 bg-[#0E1E17]'}`}>
          {article.image && <SafeImage src={article.image} alt={article.title} />}
          <div className="absolute inset-0 bg-gradient-to-t from-[#0E1E17]/80 via-[#0E1E17]/25 to-transparent" />
          <button
            onClick={onClose}
            aria-label="Close article"
            className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/95 text-[#121815] flex items-center justify-center hover:bg-white transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
          <div className="absolute bottom-5 left-6 right-6 text-white">
            <p className="text-xs font-medium text-[#F08A5B] mb-1.5">
              {article.category}
            </p>
            <h2
              id="article-modal-title"
              className="font-display text-2xl sm:text-3xl font-bold leading-tight text-balance"
            >
              {article.title}
            </h2>
          </div>
        </div>

        <div className="p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-4 text-xs text-[#525D57] pb-5 mb-6 border-b border-[#EEF1EC]">
            <span className="inline-flex items-center gap-1.5">
              <User className="w-3.5 h-3.5" /> {article.author}
            </span>
            <span className="inline-flex items-center gap-1.5 tabular-nums">
              <Calendar className="w-3.5 h-3.5" /> {article.date}
            </span>
            <span className="inline-flex items-center gap-1.5 tabular-nums">
              <Clock className="w-3.5 h-3.5" /> {article.readTime}
            </span>
          </div>

          <div className="space-y-4 text-[15px] text-[#2F3934] leading-relaxed">
            {article.content.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>

          <div className="mt-8 pt-6 border-t border-[#EEF1EC] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-xs text-[#525D57]">
              Need tailored specifications or a site assessment?
            </p>
            <button
              onClick={() => {
                onClose();
                onOpenEstimate();
              }}
              className="px-5 py-2.5 rounded-full bg-[#163B2A] hover:bg-[#21513B] text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Request Consultation
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
