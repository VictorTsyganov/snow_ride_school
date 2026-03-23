import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { RouterModule } from '@angular/router';
import { AuthService } from '@services/auth.service';
import { ButtonModule } from 'primeng/button';
import { TooltipModule } from 'primeng/tooltip';
import { CarouselModule } from 'primeng/carousel';
import { OwnerSiteState } from '../../layout/store/owner-site-state';
import { ConfigService } from '@services/config.service';
import { LayoutService } from '../../layout/service/layout.service';

@Component({
  selector: 'app-main',
  imports: [
    ButtonModule,
    RouterModule,
    TooltipModule,
    CommonModule,
    CarouselModule,
  ],
  templateUrl: './main.html',
  styleUrl: './main.scss',
})
export class Main {

  public authService = inject(AuthService)
  public ownerSiteState = inject(OwnerSiteState)
  public configService = inject(ConfigService)
  public layoutService = inject(LayoutService)

}
