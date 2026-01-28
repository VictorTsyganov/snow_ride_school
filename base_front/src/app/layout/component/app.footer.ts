import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { APP_CONSTANTS } from '../../models/constants/constants';
import { LayoutService } from '../service/layout.service';
import { OwnerDataInterface } from '../../models/ui/link';
import { RouterLink } from "@angular/router";
import { TooltipModule } from 'primeng/tooltip';
import { OwnerSiteState } from '../store/owner-site-state';


@Component({
    standalone: true,
    imports: [CommonModule, RouterLink, TooltipModule],
    selector: 'app-footer',
    template: `<div class="layout-footer">
        <div style="display: flex;">
            @for(messanger of (layoutService.isEnLanguage()? ownerSite.owner().messangers : ownerSite.owner().ru_messangers); track messanger.id){
                @if(messanger.info){
                    <a 
                        role="link"
                        tabindex="0"
                        [pTooltip]="messanger.info" 
                        tooltipPosition="top"
                        target="_blank"
                        class="text-primary mr-1 hover"
                        href="{{messanger.link}}"
                    >
                        <i class="{{messanger.icon}}" style="font-size: 2.5rem"></i>
                    </a> 
                } @else {
                    <a 
                        role="link"
                        tabindex="0"
                        target="_blank"
                        class="text-primary mr-1 hover"
                        href="{{messanger.link}}"
                    >
                        <i class="{{messanger.icon}}" style="font-size: 2.5rem"></i>
                    </a>
                }
            }
        </div>
        <div>
            <a routerLink="/" class="text-primary hover">{{ nowDate | date: 'y' }} {{layoutService.isEnLanguage()? ownerSite.owner().label : ownerSite.owner().ru_label}}</a>
        </div>
        <div>
            <a 
                role="link"
                tabindex="0"
                class="text-primary hover"
                href="mailto:{{ownerSite.owner().user.email}}"
            >
                {{ownerSite.owner().user.email}}
            </a>
        </div>
    </div>`
})
export class AppFooter {
    nowDate? = new Date()

    public layoutService = inject(LayoutService)
    public ownerSite = inject(OwnerSiteState)
}
