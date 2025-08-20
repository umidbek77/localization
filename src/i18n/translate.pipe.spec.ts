import { TranslatePipe } from './translate.pipe';
import { I18nService } from './i18n.service';
import { TestBed } from '@angular/core/testing';
import { dictionariesMap } from './index';

describe('TranslatePipe', () => {
  let pipe: TranslatePipe;
  let service: I18nService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [I18nService],
    });
    service = TestBed.inject(I18nService);
    pipe = new TranslatePipe();
    localStorage.clear();
  });

  it('should create the pipe', () => {
    expect(pipe).toBeTruthy();
  });

  it('should transform simple key', () => {
    service.setLocale('uz');
    const result = pipe.transform('header.logo');
    expect(result).toBe(dictionariesMap['uz'].header.logo);
  });

  it('should transform with parameters', () => {
    service.setLocale('uz');
    const result = pipe.transform('hero.title', { name: 'Devs' });
    expect(result).toBe('Xush kelibsiz, Devs!');
  });

  it('should handle plural forms', () => {
    service.setLocale('uz');

    const zero = pipe.transform('common.items', { count: 0 });
    expect(zero).toBe(dictionariesMap['uz'].common.items.zero);

    const one = pipe.transform('common.items', { count: 1 });
    expect(one).toBe(dictionariesMap['uz'].common.items.one);

    const many = pipe.transform('common.items', { count: 5 });
    expect(many).toBe('5 ta narsa');
  });

  it('should fallback for unknown key', () => {
    spyOn(console, 'warn');
    const result = pipe.transform('non.existing.key');
    expect(result).toBe('non.existing.key');
    expect(console.warn).toHaveBeenCalled();
  });
});
