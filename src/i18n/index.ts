import type { Locale } from '@/store/usePitWallStore';
import type { Dictionary } from './types';
import { es } from './es';
import { en } from './en';
import { fr } from './fr';

export const dictionaries: Record<Locale, Dictionary> = {
  es,
  en,
  fr,
};

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale] ?? es;
}
