import { TestBed } from '@angular/core/testing';
import { I18nService } from './i18n.service';
import { dictionariesMap, Languages } from './index';

describe('I18nService', () => {
  let service: I18nService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(I18nService);
    localStorage.clear();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should return string translation', () => {
    service.setLocale('uz');
    const result = service.t('header.logo');
    expect(result).toBe(dictionariesMap['uz'].header.logo);
  });

  it('should interpolate parameters', () => {
    service.setLocale('uz');
    const result = service.t('hero.title', { name: 'Devs' });
    expect(result).toBe('Xush kelibsiz, Devs!');
  });

  describe('plural translations', () => {
    beforeEach(() => service.setLocale('uz'));

    it('should return zero form', () => {
      const result = service.t('common.items', { count: 0 });
      expect(result).toBe(dictionariesMap['uz'].common.items.zero);
    });

    it('should return one form', () => {
      const result = service.t('common.items', { count: 1 });
      expect(result).toBe(dictionariesMap['uz'].common.items.one);
    });

    it('should return many form', () => {
      const result = service.t('common.items', { count: 5 });
      expect(result).toBe('5 ta narsa');
    });
  });

  it('should store locale in localStorage', () => {
    service.setLocale('ru');
    expect(localStorage.getItem('app_locale')).toBe('ru');
  });

  it('should fallback to uz if unknown locale', () => {
    service.setLocale('fr' as Languages);
    expect(service['locale']()).toBe('uz');
  });

  it('should warn if key not found', () => {
    spyOn(console, 'warn');
    service.t('non.existing.key');
    expect(console.warn).toHaveBeenCalledWith('[i18n] Key not found: non.existing.key');
  });
});
