import React, { useEffect } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

// Visualizador em tela cheia para as artes do portfólio.
export default function Lightbox({ items, index, onClose, onChange, labels, lang }) {
  const open = index !== null;

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = e => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onChange((index + 1) % items.length);
      if (e.key === 'ArrowLeft') onChange((index - 1 + items.length) % items.length);
    };
    window.addEventListener('keydown', onKey);
    return () => { document.body.style.overflow = prev; window.removeEventListener('keydown', onKey); };
  }, [open, index, items.length, onClose, onChange]);

  if (!open) return null;
  const item = items[index];
  const title = item[lang] || item.en;
  const navBtn = 'absolute top-1/2 -translate-y-1/2 p-2 md:p-3 rounded-full bg-black/50 text-white hover:bg-[#ffb65c] hover:text-[#1a1525] transition-colors';

  return (
    <div
      role="dialog" aria-modal="true" aria-label={title}
      className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-sm flex flex-col items-center justify-center p-4 md:p-10"
      onMouseDown={e => { if (e.target === e.currentTarget) onClose(); }}
    >
      <button type="button" onClick={onClose} aria-label={labels.close}
        className="absolute top-3 right-3 p-2 rounded-full text-white/80 hover:text-white hover:bg-white/10">
        <X size={28} />
      </button>

      <img src={item.full} alt={title}
        className="max-w-full max-h-[80vh] object-contain rounded-lg shadow-2xl" />
      <p className="mt-4 text-gray-300 text-sm md:text-base text-center">
        {title} <span className="text-gray-500">· {index + 1}/{items.length}</span>
      </p>

      <button type="button" onClick={() => onChange((index - 1 + items.length) % items.length)}
        aria-label={labels.prev} className={`${navBtn} left-2 md:left-6`}>
        <ChevronLeft size={28} />
      </button>
      <button type="button" onClick={() => onChange((index + 1) % items.length)}
        aria-label={labels.next} className={`${navBtn} right-2 md:right-6`}>
        <ChevronRight size={28} />
      </button>
    </div>
  );
}
