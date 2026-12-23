import type { Language } from '@/src/types/menu';

export function formatPrice(amount: number, lang: Language): string {
  const formatted = amount.toFixed(2);
  return lang === 'it' ? `€${formatted.replace('.', ',')}` : `€${formatted}`;
}
