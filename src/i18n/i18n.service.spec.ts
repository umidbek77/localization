import { TestBed } from '@angular/core/testing';
import { I18nService } from './i18n.service';
import { dictionariesMap } from './index';


describe('I18nService', () => {
  let service: I18nService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(I18nService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should return translated string for key', () => {
    service.setLocale('en');
    const result = service.t('header.logo');
    expect(result).toBe(dictionariesMap.en.header.logo);
  });

  it('should replace params correctly', () => {
    service.setLocale('uz');
    const result = service.t('hero.title', { name: 'Devs' });
    expect(result).toBe('Xush kelibsiz, Devs!');
  });

  it('should handle plurals correctly', () => {
    service.setLocale('ru');
    expect(service.t('common.items', { count: 0 })).toBe('Нет предметов');
    expect(service.t('common.items', { count: 1 })).toBe('Один предмет');
    expect(service.t('common.items', { count: 5 })).toBe('5 предметов');
  });

  it('should warn if key is missing', () => {
  let warnedMessage = '';

  const originalWarn = console.warn;
  console.warn = (msg?: any, ...optionalParams: any[]) => {
    warnedMessage = msg;
  };

  service.t('non.existing.key');

  expect(warnedMessage).toBe('[i18n] Key not found: non.existing.key');

  console.warn = originalWarn;
});

});
