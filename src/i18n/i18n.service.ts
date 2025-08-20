import { Injectable, signal } from '@angular/core';
import { dictionariesMap, Languages, Dictionary } from './index';

type PluralDict = {
  zero?: string;
  one?: string;
  many: string;
};

@Injectable({ providedIn: 'root' })
export class I18nService {
  private storageKey = 'app_locale';
  locale = signal<Languages>(this.detectInitialLocale());

  t(path: string, params?: Record<string, string | number>): string {
    const dict = dictionariesMap[this.locale()];
    const value = path.split('.').reduce((acc: any, key: string) => acc?.[key], dict);

    if (!value) {
      console.warn(`[i18n] Key not found: ${path}`);
      return path;
    }

    if (typeof value === 'string') return this.interpolate(value, params);

    if (typeof value === 'object' && params?.['count'] !== undefined) {
  const count = params['count'] as number;
  const plural = value as PluralDict;

  switch (count) {
    case 0:
      if (plural.zero) return this.interpolate(plural.zero, params);
      break;
    case 1:
      if (plural.one) return this.interpolate(plural.one, params);
      break;
    default:
      return this.interpolate(plural.many, params);
  }
}

    return JSON.stringify(value);
  }

  setLocale(lang: Languages) {
    if (!dictionariesMap[lang]) return;
    this.locale.set(lang);
    if (typeof window !== 'undefined') localStorage.setItem(this.storageKey, lang);
  }

  private detectInitialLocale(): Languages {
  switch (true) {
    case (typeof window === 'undefined'):
      return 'uz';

    default:
      const saved = localStorage.getItem(this.storageKey) as Languages | null;
      if (saved && dictionariesMap[saved]) return saved;

      const navLang = navigator.language.slice(0, 2) as Languages;
      if (dictionariesMap[navLang]) return navLang;

      return 'uz';
  }
}

  private interpolate(str: string, params?: Record<string, string | number>): string {
    if (!params) return str;
    return str.replace(/\{(\w+)\}/g, (_, key) => String(params[key] ?? `{${key}}`));
  }
}
