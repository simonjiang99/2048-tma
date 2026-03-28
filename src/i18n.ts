import type { Translations } from './types.ts';
import en from '../locales/en.json';
import km from '../locales/km.json';

const translations: Record<string, Translations> = {
  en: en as Translations,
  km: km as Translations,
};

export function detectLanguage(): string {
  const tgLang = window.Telegram?.WebApp?.initDataUnsafe?.user?.language_code;
  if (tgLang && tgLang.startsWith('km')) return 'km';
  return 'en';
}

export function getTranslations(lang: string): Translations {
  return translations[lang] ?? translations['en'];
}

export function applyTranslations(t: Translations): void {
  const elements = document.querySelectorAll<HTMLElement>('[data-i18n]');
  for (const el of elements) {
    const key = el.dataset.i18n as keyof Translations;
    if (t[key]) el.textContent = t[key];
  }
}

export function applyKhmerFont(lang: string): void {
  if (lang === 'km') {
    document.documentElement.lang = 'km';
  }
}
