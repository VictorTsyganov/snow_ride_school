import { Component, inject, output } from '@angular/core';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import {ToastModule} from "primeng/toast";
import { ConfirmationService, MessageService } from 'primeng/api';
import { ProjectInterface } from '@models/project';
import { LayoutService } from '../../../../layout/service/layout.service';
import { ReviewInterface } from '@models/review';
import { CommentInterface } from '@models/comment';

@Component({
  selector: 'app-confirm-dialog',
  standalone: true,
  providers: [ConfirmationService, MessageService],
  imports: [ConfirmDialogModule, ToastModule],
  templateUrl: './confirm-dialog.html',
})
export class ConfirmDialog {
  
  deleteProject = output<ProjectInterface>()
  deleteReview = output<ReviewInterface>()
  deleteComment = output<CommentInterface>()
  changePassword = output<boolean>()

  private confirmationService = inject(ConfirmationService)
  private messageService = inject(MessageService)
  private layoutService = inject(LayoutService)

  confirmDelete(project: ProjectInterface) {
        this.confirmationService.confirm({
            message: this.layoutService.isEnLanguage() ? `Do you want to delete this posr ${project.title}?` : `Вы уверены, что хотите удалить пост ${project.title}?`,
            header: this.layoutService.isEnLanguage() ? 'Attention!' : 'Внимание!',
            icon: 'pi pi-info-circle',
            rejectLabel: this.layoutService.isEnLanguage() ? 'Cancel' : 'Отмена',
            rejectButtonProps: {
                label: this.layoutService.isEnLanguage() ? 'Cancel' : 'Отмена',
                severity: 'secondary',
                outlined: true,
            },
            acceptButtonProps: {
                label: this.layoutService.isEnLanguage() ? 'Delete' : 'Удалить',
                severity: 'danger',
            },

            accept: () => {
                this.messageService.add({ severity: 'contrast', summary: 'Confirmed', detail: `Post ${project.title} deleted` });
                this.deleteProject.emit(project)
            },
            reject: () => {
                this.messageService.add(
                    {
                        severity: 'contrast',
                        summary: this.layoutService.isEnLanguage() ? 'Rejected' : 'Отменено',
                        detail: this.layoutService.isEnLanguage() ? 'You have rejected' : 'Вы отменили действие'
                    }
                );
            },
        });
    }

   confirmChangePassword() {
        this.confirmationService.confirm({
            message: this.layoutService.isEnLanguage() ? `Do you want change password?` : `Вы уверены, что хотите изменить пароль?`,
            header: this.layoutService.isEnLanguage() ? 'Attention!' : 'Внимание!',
            icon: 'pi pi-info-circle',
            rejectLabel: this.layoutService.isEnLanguage() ? 'Cancel' : 'Отмена',
            rejectButtonProps: {
                label: this.layoutService.isEnLanguage() ? 'Cancel' : 'Отмена',
                severity: 'secondary',
                outlined: true,
            },
            acceptButtonProps: {
                label: this.layoutService.isEnLanguage() ? 'Confirm' : 'Подтвердить',
                severity: 'danger',
            },

            accept: () => {
                this.changePassword.emit(true)
            },
            reject: () => {
                this.messageService.add(
                    {
                        severity: 'contrast',
                        summary: this.layoutService.isEnLanguage() ? 'Rejected' : 'Отменено',
                        detail: this.layoutService.isEnLanguage() ? 'You have rejected' : 'Вы отменили действие'
                    }
                );
            },
        });
    }

    confirmDeleteReview(review: ReviewInterface) {
        this.confirmationService.confirm({
            message: this.layoutService.isEnLanguage() ? `Do you want to delete this review?` : `Вы уверены, что хотите удалить  отзыв?`,
            header: this.layoutService.isEnLanguage() ? 'Attention!' : 'Внимание!',
            icon: 'pi pi-info-circle',
            rejectLabel: this.layoutService.isEnLanguage() ? 'Cancel' : 'Отмена',
            rejectButtonProps: {
                label: this.layoutService.isEnLanguage() ? 'Cancel' : 'Отмена',
                severity: 'secondary',
                outlined: true,
            },
            acceptButtonProps: {
                label: this.layoutService.isEnLanguage() ? 'Delete' : 'Удалить',
                severity: 'danger',
            },

            accept: () => {
                this.messageService.add({ severity: 'contrast', summary: 'Confirmed', detail: `Review deleted` });
                this.deleteReview.emit(review)
            },
            reject: () => {
                this.messageService.add(
                    {
                        severity: 'contrast',
                        summary: this.layoutService.isEnLanguage() ? 'Rejected' : 'Отменено',
                        detail: this.layoutService.isEnLanguage() ? 'You have rejected' : 'Вы отменили действие'
                    }
                );
            },
        });
    }

    confirmDeleteComment(comment: CommentInterface) {
        this.confirmationService.confirm({
            message: this.layoutService.isEnLanguage() ? `Do you want to delete this comment?` : `Вы уверены, что хотите удалить комментарий?`,
            header: this.layoutService.isEnLanguage() ? 'Attention!' : 'Внимание!',
            icon: 'pi pi-info-circle',
            rejectLabel: this.layoutService.isEnLanguage() ? 'Cancel' : 'Отмена',
            rejectButtonProps: {
                label: this.layoutService.isEnLanguage() ? 'Cancel' : 'Отмена',
                severity: 'secondary',
                outlined: true,
            },
            acceptButtonProps: {
                label: this.layoutService.isEnLanguage() ? 'Delete' : 'Удалить',
                severity: 'danger',
            },

            accept: () => {
                this.messageService.add({ severity: 'contrast', summary: 'Confirmed', detail: `Coment deleted` });
                this.deleteComment.emit(comment)
            },
            reject: () => {
                this.messageService.add(
                    {
                        severity: 'contrast',
                        summary: this.layoutService.isEnLanguage() ? 'Rejected' : 'Отменено',
                        detail: this.layoutService.isEnLanguage() ? 'You have rejected' : 'Вы отменили действие'
                    }
                );
            },
        });
    }
}
