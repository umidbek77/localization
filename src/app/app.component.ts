import { Component } from '@angular/core';
import { I18nService } from './../i18n/i18n.service';
import { TranslatePipe } from './../i18n/translate.pipe';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ TranslatePipe],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  constructor(public i18n: I18nService) {}

  languages = [
    { label: 'UZ', value: 'uz' },
    { label: 'RU', value: 'ru' },
    { label: 'EN', value: 'en' }
  ];

  selectedLanguage = 'uz';
  
  setLanguage(event: Event) {
  const select = event.target as HTMLSelectElement;
  const lang = select.value as 'uz' | 'ru' | 'en';
  this.i18n.setLocale(lang);
}

}
