import { useEffect } from 'react';
import { X } from 'lucide-react';
import { ALLERGENS } from '@/src/data/menuData';
import type { Language } from '@/src/types/menu';

interface AllergensModalProps {
  open: boolean;
  lang: Language;
  onClose: () => void;
}

export function AllergensModal({ open, lang, onClose }: AllergensModalProps) {
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#131B26]/55 backdrop-blur-[2px] p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="allergens-modal-title"
    >
      <div
        className="w-full max-w-2xl max-h-[85vh] bg-white rounded-xl flex flex-col overflow-hidden shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 border-b border-[#E2E6EC] flex items-center justify-between gap-4 shrink-0">
          <div>
            <h2
              id="allergens-modal-title"
              className="font-display text-xl font-medium text-[#131B26]"
            >
              {lang === 'it' ? 'Legenda allergeni' : 'Allergen guide'}
            </h2>
            <p className="text-xs text-[#526071] mt-0.5">
              {lang === 'it'
                ? 'Regolamento UE n. 1169/2011'
                : 'EU Regulation No. 1169/2011'}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={lang === 'it' ? 'Chiudi' : 'Close'}
            className="w-10 h-10 flex items-center justify-center rounded-lg text-[#131B26] hover:bg-[#EEF1F5] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="overflow-y-auto px-6 py-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4">
            {ALLERGENS.map((item) => (
              <div
                key={item.id}
                className="flex items-start gap-3 pb-3 border-b border-[#E2E6EC]"
              >
                <span className="font-mono text-xs font-medium text-[#16263B] tabular-nums w-5 shrink-0 pt-0.5">
                  {String(item.id).padStart(2, '0')}
                </span>
                <div>
                  <div className="text-sm font-semibold text-[#131B26]">
                    {item.name[lang]}
                  </div>
                  <div className="text-xs text-[#526071] leading-snug mt-0.5">
                    {item.detail[lang]}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <p className="mt-5 text-xs text-[#526071] leading-relaxed">
            {lang === 'it'
              ? 'Tutti i piatti vengono preparati in un ambiente che utilizza farine di frumento, latticini e frutta a guscio. Per allergie severe, avvisa sempre il personale prima di ordinare.'
              : 'All dishes are prepared in a kitchen that handles wheat flour, dairy, and tree nuts. If you have a severe allergy, please notify our staff before ordering.'}
          </p>
        </div>
      </div>
    </div>
  );
}
