import { Component, inject } from '@angular/core';
import { ErrorService } from '@services/error.service';
import { DialogModule } from 'primeng/dialog';
import { ButtonModule } from "primeng/button";
import { CommonModule } from '@angular/common';
import { LoadingService } from '../../../../layout/service/loading.service';
import { ErrorInterface } from '@models/errors';


@Component({
  selector: 'app-show-error',
  standalone: true,
  imports: [CommonModule, DialogModule, ButtonModule],
  templateUrl: './show-error-dialog.html'
})
export class ShowErrorDialog {

  visible: boolean = false
  showErrors: ErrorInterface = {}

  public errorService = inject(ErrorService)
  private loadingService = inject(LoadingService)

  constructor() {
    this.hasError()
  }

  errorTypeIsArray(error: any): string[] | null {
    if(Array.isArray(error)) {
      return error
    } else if(typeof error === 'string') {
      return [error]
    } else {
      return null
    } 
  }

  private hasError()  {
    this.errorService.error$.subscribe(data => {
      if(data) {
        this.showErrors = data.error
        this.visible = true

      }
    })
  }

  closeDialog() {
    this.visible = false
    this.loadingService.setIsloadingFalse()
  }
}
