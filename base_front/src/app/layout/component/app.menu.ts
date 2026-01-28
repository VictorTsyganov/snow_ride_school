import { Component, effect, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MenuItem } from 'primeng/api';
import { AppMenuitem } from './app.menuitem';
import { APP_CONSTANTS } from '../../models/constants/constants';
import { LayoutService } from '../service/layout.service';

@Component({
    selector: 'app-menu',
    standalone: true,
    imports: [CommonModule, AppMenuitem, RouterModule],
    template: `<ul class="layout-menu">
        <ng-container *ngFor="let item of menuLinks; let i = index">
            <li app-menuitem *ngIf="!item.separator" [item]="item" [index]="i" [root]="true"></li>
            <li *ngIf="item.separator" class="menu-separator"></li>
        </ng-container>
    </ul> `
})
export class AppMenu {
    menuLinks: MenuItem[] = [];

    private layoutService = inject(LayoutService)

    constructor(){
        effect(() => {
            this.setMenuLinks()
        })
    }

    ngOnInit() {
        this.setMenuLinks()
    }

    private setMenuLinks(): void {
        if(this.layoutService.isEnLanguage()){
            this.menuLinks = [
            {
                label: 'Menu',
                items: APP_CONSTANTS.EN_APP_MENU_ITEMS
            }
        ]
        } else {
            this.menuLinks = [
            {
                label: 'Меню',
                items: APP_CONSTANTS.RU_APP_MENU_ITEMS
            }
        ]
        }
    }
}
