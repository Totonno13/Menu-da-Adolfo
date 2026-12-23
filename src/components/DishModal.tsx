import { useEffect } from 'react';
import { X } from 'lucide-react';
import { ALLERGENS, DIETARY_LABELS } from '@/src/data/menuData';
import type { Language, MenuItem } from '@/src/types/menu';
import { formatPrice } from '@/src/utils/format';
import { DishImage } from './DishImage';

interface DishModalProps {
  item: MenuItem | null;
  lang: Language;
  extrasFromPrice: number;
  onClose: () => void;
}

export function DishModal({ item, lang, extrasFromPrice, onClose }: DishModalProps) {
  useEffect(() => {
    if (!item) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [item, onClose]);

  if (!item) return null;

  const allergenList = (item.allergens ?? [])
    .map((num) => ALLERGENS.find((a) => a.id === num))
    .filter((a): a is NonNullable<typeof a> => Boolean(a));

  const dietaryList = (item.dietary ?? []).map((tag) => DIETARY_LABELS[tag][lang]);
  const isPizza = item.categoryId === 'pizze-rosse' || item.categoryId === 'pizze-bianche';

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#131B26]/55 backdrop-blur-[2px] p-0 sm:p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="dish-modal-title"
    >
      <div
        className="relative w-full sm:max-w-lg max-h-[90vh] flex flex-col bg-white rounded-t-2xl sm:rounded-xl overflow-hidden shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sm:hidden flex justify-center pt-2.5 pb-1 shrink-0 bg-white">
          <div className="w-10 h-1 rounded-full bg-[#E2E6EC]" />
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label={lang === 'it' ? 'Chiudi scheda' : 'Close details'}
          className="absolute top-3 right-3 z-10 flex items-center justify-center w-10 h-10 rounded-full bg-white/95 text-[#131B26] border border-[#E2E6EC] hover:bg-[#EEF1F5] transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" strokeWidth={1.75} />
        </button>

        <div className="overflow-y-auto flex-1">
          {item.image && (
            <div className="w-full aspect-[4/3] max-h-[260px] overflow-hidden bg-[#EEF1F5]">
              <DishImage
                src={item.image}
                alt={item.name[lang]}
                className="w-full h-full"
              />
            </div>
          )}

          <div className={`p-5 sm:p-6 ${item.image ? '' : 'pt-12 sm:pt-6'}`}>
            {(item.signature || dietaryList.length > 0 || item.unit) && (
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#526071] mb-2">
                {item.signature && (
                  <span className="text-[#16263B] font-semibold">
                    {lang === 'it' ? 'Specialità della casa' : 'House special'}
                  </span>
                )}
                {item.signature && (item.unit || dietaryList.length > 0) && (
                  <span aria-hidden="true">·</span>
                )}
                {item.unit && (
                  <span className="font-mono">{item.unit}</span>
                )}
                {item.unit && dietaryList.length > 0 && (
                  <span aria-hidden="true">·</span>
                )}
                {dietaryList.map((label, idx) => (
                  <span key={label} className="inline-flex items-center gap-2">
                    <span>{label}</span>
                    {idx < dietaryList.length - 1 && <span aria-hidden="true">·</span>}
                  </span>
                ))}
              </div>
            )}

            <h2
              id="dish-modal-title"
              className="font-display text-2xl font-medium text-[#131B26] leading-tight pr-8"
            >
              {item.name[lang]}
            </h2>

            <p className="mt-2.5 text-[15px] leading-relaxed text-[#526071]">
              {item.description[lang]}
            </p>

            {/* Prices */}
            <div className="mt-5 p-4 rounded-lg bg-[#F7F8FA] border border-[#E2E6EC]">
              {item.priceMaxi !== undefined ? (
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <div className="text-xs text-[#526071]">
                      {lang === 'it' ? 'Normale' : 'Regular'}
                    </div>
                    <div className="font-mono text-lg font-medium text-[#131B26] tabular-nums mt-0.5">
                      {formatPrice(item.price, lang)}
                    </div>
                  </div>
                  <div className="pl-4 border-l border-[#E2E6EC]">
                    <div className="text-xs text-[#526071]">Maxi</div>
                    <div className="font-mono text-lg font-medium text-[#131B26] tabular-nums mt-0.5">
                      {formatPrice(item.priceMaxi, lang)}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="flex items-baseline justify-between gap-4">
                  <span className="text-xs text-[#526071]">
                    {item.unit
                      ? `${lang === 'it' ? 'Formato' : 'Size'} ${item.unit}`
                      : isPizza
                      ? lang === 'it'
                        ? 'Solo formato Normale'
                        : 'Regular size only'
                      : lang === 'it'
                      ? 'Prezzo'
                      : 'Price'}
                  </span>
                  <span className="font-mono text-lg font-medium text-[#131B26] tabular-nums">
                    {formatPrice(item.price, lang)}
                  </span>
                </div>
              )}

              {isPizza && (
                <p className="mt-3 pt-3 border-t border-[#E2E6EC] text-xs text-[#526071]">
                  {lang === 'it'
                    ? `Aggiunte extra da ${formatPrice(extrasFromPrice, lang)}.`
                    : `Extra toppings from ${formatPrice(extrasFromPrice, lang)}.`}
                </p>
              )}
            </div>

            {/* Allergens */}
            <div className="mt-5 pt-4 border-t border-[#E2E6EC]">
              <h3 className="text-xs font-semibold text-[#131B26] mb-1.5">
                {lang === 'it' ? 'Allergeni dichiarati' : 'Declared allergens'}
              </h3>
              {allergenList.length > 0 ? (
                <p className="text-xs text-[#526071] leading-relaxed">
                  {allergenList.map((a) => `${a.id} ${a.name[lang]}`).join(' · ')}
                </p>
              ) : (
                <p className="text-xs text-[#526071]">
                  {lang === 'it'
                    ? 'Nessuno dei 14 allergeni principali.'
                    : 'None of the 14 major allergens.'}
                </p>
              )}
            </div>
          </div>
        </div>

        <div className="p-4 border-t border-[#E2E6EC] bg-white shrink-0">
          <button
            type="button"
            onClick={onClose}
            className="w-full min-h-[44px] px-5 py-2.5 rounded-lg bg-[#16263B] hover:bg-[#0F1B2B] text-white text-sm font-medium transition-colors cursor-pointer"
          >
            {lang === 'it' ? 'Torna al menu' : 'Back to menu'}
          </button>
        </div>
      </div>
    </div>
  );
}
