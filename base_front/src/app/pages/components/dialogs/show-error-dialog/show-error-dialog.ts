import { Component, inject } from '@angular/core';
import { ErrorService } from '@services/error.service';
import { DialogModule } from 'primeng/dialog';
import { ButtonModule } from "primeng/button";
import { CommonModule } from '@angular/common';
import { LoadingService } from '../../../../layout/service/loading.service';


@Component({
  selector: 'app-show-error',
  standalone: true,
  imports: [CommonModule, DialogModule, ButtonModule],
  templateUrl: './show-error-dialog.html'
})
export class ShowErrorDialog {

  visible: boolean = false

  public errorService = inject(ErrorService)
  private loadingService = inject(LoadingService)

  constructor() {
    this.hasError()
  }

  private hasError()  {
    this.errorService.error$.subscribe(data => {
      if(data) {
        this.visible = true
      }
    })
  }

  closeDialog() {
    this.visible = false
    this.loadingService.setIsloadingFalse()
  }
}
