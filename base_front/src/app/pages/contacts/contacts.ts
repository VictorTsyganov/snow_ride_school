import { Component } from '@angular/core';
import { TranslateService, TranslatePipe } from '@ngx-translate/core';

@Component({
  selector: 'app-contacts',
  standalone: true,
  imports: [TranslatePipe], // Импортируем пайп для использования в HTML
  template: `
    <div>
      <h1>{{ 'HOME.TITLE' | translate }}</h1>
      <p>{{ 'HOME.HELLO' | translate: { name: 'Разработчик' } }}</p>
      
      <button (click)="changeLang('ru')">RU</button>
      <button (click)="changeLang('en')">EN</button>
    </div>
  `
})
export class Contacts {
  constructor(private translate: TranslateService) {}

  changeLang(lang: string) {
    this.translate.use(lang);
  }
}