import { CommonModule, NgOptimizedImage } from '@angular/common';
import { Component, inject, OnInit, signal, WritableSignal } from '@angular/core';
import { RouterModule } from '@angular/router';
import { AuthService } from '@services/auth.service';
import { ButtonModule } from 'primeng/button';
import { TooltipModule } from 'primeng/tooltip';
import { CarouselModule } from 'primeng/carousel';
import { OwnerSiteState } from '../../layout/store/owner-site-state';
import { ConfigService } from '@services/config.service';
import { LayoutService } from '../../layout/service/layout.service';
import { GalleriaModule } from "primeng/galleria";
import { ImageInterface } from '@models/project';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-main',
  standalone: true,
  imports: [
    ButtonModule,
    RouterModule,
    TooltipModule,
    CommonModule,
    CarouselModule,
    NgOptimizedImage,
    GalleriaModule,
    TranslateModule
],
  templateUrl: './main.html',
  styleUrl: './main.scss',
})
export class Main implements OnInit {

  horisontalImages: WritableSignal<ImageInterface[]> = signal([])
  verticalImages: WritableSignal<ImageInterface[]> = signal([])

  public authService = inject(AuthService)
  public ownerSiteState = inject(OwnerSiteState)
  public configService = inject(ConfigService)
  public layoutService = inject(LayoutService)

  constructor() {
    this.horisontalImages.set(this.ownerSiteState.owner().images.filter(image => image.orientation === 'horizontal'))
    this.verticalImages.set(this.ownerSiteState.owner().images.filter(image => image.orientation === 'vertical'))
  }

  ngOnInit(): void {
    
  }

}
