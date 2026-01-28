import { Component, inject, output } from '@angular/core';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import {ToastModule} from "primeng/toast";
import { ConfirmationService, MessageService } from 'primeng/api';
import { ProjectInterface } from '@models/project';

@Component({
  selector: 'app-confirm-dialog',
  standalone: true,
  providers: [ConfirmationService, MessageService],
  imports: [ConfirmDialogModule, ToastModule],
  templateUrl: './confirm-dialog.html',
})
export class ConfirmDialog {
  
  deleteProject = output<ProjectInterface>()
  changePassword = output<boolean>()

  private confirmationService = inject(ConfirmationService)
  private messageService = inject(MessageService)

  confirmDelete(project: ProjectInterface) {
        this.confirmationService.confirm({
            message: `Do you want to delete this project ${project.title}?`,
            header: 'Danger Zone',
            icon: 'pi pi-info-circle',
            rejectLabel: 'Cancel',
            rejectButtonProps: {
                label: 'Cancel',
                severity: 'secondary',
                outlined: true,
            },
            acceptButtonProps: {
                label: 'Delete',
                severity: 'danger',
            },

            accept: () => {
                this.messageService.add({ severity: 'contrast', summary: 'Confirmed', detail: `Project ${project.title} deleted` });
                this.deleteProject.emit(project)
            },
            reject: () => {
                this.messageService.add({ severity: 'contrast', summary: 'Rejected', detail: 'You have rejected' });
            },
        });
    }

   confirmChangePassword() {
        this.confirmationService.confirm({
            message: `Do you want change password?`,
            header: 'Danger Zone',
            icon: 'pi pi-info-circle',
            rejectLabel: 'Cancel',
            rejectButtonProps: {
                label: 'Cancel',
                severity: 'secondary',
                outlined: true,
            },
            acceptButtonProps: {
                label: 'Confirm',
                severity: 'danger',
            },

            accept: () => {
                this.changePassword.emit(true)
            },
            reject: () => {
                this.messageService.add({ severity: 'contrast', summary: 'Rejected', detail: 'You have rejected' });
            },
        });
    } 
}
