import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { LayoutService } from '../../layout/service/layout.service';
import { OwnerSiteState } from '../../layout/store/owner-site-state';
import { MessangerInterface } from '../../models/layout/owner-site';

@Component({
  selector: 'app-contacts',
  standalone: true,
  imports: [CommonModule, TranslateModule],
  templateUrl: './contacts.html',
  styleUrl: './contacts.scss',
})
export class Contacts {
  public ownerSiteState = inject(OwnerSiteState);
  public layoutService = inject(LayoutService);

  get messengers(): MessangerInterface[] {
    const owner = this.ownerSiteState.owner();
    return this.layoutService.isEnLanguage() ? owner.messangers : owner.ru_messangers;
  }

  get ownerName(): string {
    const user = this.ownerSiteState.owner().user;
    const firstName = this.layoutService.isEnLanguage() ? user.first_name : user.ru_first_name || user.first_name;
    const lastName = this.layoutService.isEnLanguage() ? user.last_name : user.ru_last_name || user.last_name;
    return [firstName, lastName].filter(Boolean).join(' ');
  }
}