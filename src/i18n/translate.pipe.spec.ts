import { TranslatePipe } from './translate.pipe';
import { I18nService } from './i18n.service';
import { TestBed } from '@angular/core/testing';

describe('TranslatePipe', () => {
  let pipe: TranslatePipe;
  let service: I18nService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [I18nService]
    });
    service = TestBed.inject(I18nService);
    pipe = new TranslatePipe();
  });

  it('create an instance', () => {
    expect(pipe).toBeTruthy();
  });

  it('should translate key', () => {
    service.setLocale('en');
    expect(pipe.transform('header.logo')).toBe(service.t('header.logo'));
  });

  it('should replace params', () => {
    service.setLocale('uz');
    expect(pipe.transform('hero.title', { name: 'Umid' })).toBe('Xush kelibsiz, Umid!');
  });
});
