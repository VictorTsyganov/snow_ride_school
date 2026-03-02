import { Component, inject, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { CheckboxModule } from 'primeng/checkbox';
import { InputTextModule } from 'primeng/inputtext';
import { PasswordModule } from 'primeng/password';
import { RippleModule } from 'primeng/ripple';
import { AuthService } from '@services/auth.service';
import { ConfirmDialog } from "@pages/components/dialogs/confirm-dialog/confirm-dialog";
import { MessageService } from 'primeng/api';
import { Toast } from "primeng/toast";
import { LoadingService } from '../../layout/service/loading.service';
import { ErrorService } from '@services/error.service';
import { TranslateModule } from '@ngx-translate/core';
import { LayoutService } from '../../layout/service/layout.service';

@Component({
    selector: 'app-change-password',
    standalone: true,
    imports: [
        ButtonModule,
        CheckboxModule,
        InputTextModule,
        PasswordModule,
        FormsModule,
        RouterModule,
        RippleModule,
        ReactiveFormsModule,
        ConfirmDialog,
        Toast,
        TranslateModule
    ],
    providers: [MessageService],
    template: ` <app-confirm-dialog
                    (changePassword) = "changePassword($event)"
                ></app-confirm-dialog>
                <p-toast style="width: 300px;" />
        <div class="flex items-center justify-center overflow-hidden">
            <div class="flex flex-col items-center justify-center">
                <div style="border-radius: 56px; padding: 0.3rem; background: var(--primary-color)">
                    <div class="w-full bg-surface-0 dark:bg-surface-900 py-5 px-8 xs:px-10 sm:px-20" style="border-radius: 53px">
                        <div class="text-center mb-8" style="justify-items: center;">
                            <img style="margin-bottom: 1rem;" src="sign_up.ico" alt="Logo">
                            <div class="text-surface-900 dark:text-surface-0 text-3xl mb-4" style="font-weight: 700;">{{'CHANGE_PASSWORD.LABEL' | translate}}</div>
                        </div>

                        <form 
                            [formGroup]="changePasswordForm"
                            (ngSubmit)="showChengePassordConfirmDialog()"
                        >
                            <label for="current_password" class="block text-surface-900 dark:text-surface-0 font-medium text-xl mb-2">{{'CHANGE_PASSWORD.CHANGE_PASSWORD_FORM.CURRENT_PASSWORD_LABEL' | translate}}</label>
                            <p-password id="current_password" placeholder="{{'CHANGE_PASSWORD.CHANGE_PASSWORD_FORM.CURRENT_PASSWORD_PLACEHOLDER' | translate}}" [toggleMask]="true" class="w-full md:w-120 mb-8" [fluid]="true" [feedback]="false"
                                formControlName='current_password'
                                [invalid]="changePasswordForm.get('current_password')?.invalid && changePasswordForm.get('current_password')?.touched"
                            ></p-password>

                            <label for="new_password" class="block text-surface-900 dark:text-surface-0 font-medium text-xl mb-2">{{'CHANGE_PASSWORD.CHANGE_PASSWORD_FORM.NEW_PASSWORD_LABEL' | translate}}</label>
                            <p-password id="new_password" placeholder="{{'CHANGE_PASSWORD.CHANGE_PASSWORD_FORM.NEW_PASSWORD_PLACEHOLDER' | translate}}" [toggleMask]="true" class="w-full md:w-120 mb-8" [fluid]="true" [feedback]="false"
                                formControlName='new_password'
                                [invalid]="changePasswordForm.get('new_password')?.invalid && changePasswordForm.get('new_password')?.touched"
                            ></p-password>
                            <div class="mb-8">
                                <label for="re_new_password" class="block text-surface-900 dark:text-surface-0 font-medium text-xl mb-2">{{'CHANGE_PASSWORD.CHANGE_PASSWORD_FORM.CONFIRM_NEW_PASSWORD_LABEL' | translate}}</label>
                                <p-password id="re_new_password" placeholder="{{'CHANGE_PASSWORD.CHANGE_PASSWORD_FORM.CONFIRM_NEW_PASSWORD_PLACEHOLDER' | translate}}" [toggleMask]="true" class="w-full md:w-120" [fluid]="true" [feedback]="false"
                                    formControlName='re_new_password'
                                    [invalid]="changePasswordForm.get('re_new_password')?.invalid && changePasswordForm.get('re_new_password')?.touched"
                                ></p-password>

                                @if(!checkPasswords){
                                <small [style]="{color: 'var(--p-inputtext-invalid-border-color)'}">{{'CHANGE_PASSWORD.CHANGE_PASSWORD_FORM.MATCH_PASSWORD_ERROR' | translate}}</small>
                                }
                            </div>
                            
                            <p-button
                                label="{{'CHANGE_PASSWORD.CHANGE_PASSWORD_FORM.SUBMIT_CHANGE_PASSWORD_BTN_LABEL' | translate}}"
                                styleClass="mb-8"
                                type="submit"
                                [disabled]="disableSubmitBTN"
                            ></p-button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    `
})
export class ChangePassword {
    @ViewChild(ConfirmDialog) confirmDialog!: ConfirmDialog
    disableSubmitBTN: boolean = false

    private formBuilder = inject(FormBuilder)
    private router = inject(Router)
    private authService = inject(AuthService)
    private messageService = inject(MessageService)
    private loadingService = inject(LoadingService)
    private errorService = inject(ErrorService)
    private layoutService = inject(LayoutService)

    changePasswordForm: FormGroup = this.formBuilder.group({
        new_password: ['', [Validators.required]],
        re_new_password: ['', [Validators.required]],
        current_password: ['', [Validators.required]],
    })

    showChengePassordConfirmDialog() {
        if(this.changePasswordForm.invalid || !this.checkPasswords){
            this.changePasswordForm.markAllAsTouched()
            if (this.layoutService.isEnLanguage()) {
                this.messageService.add({ severity: 'error', summary: 'Error', detail: `Please fill in all required fields` })
            } else {
                this.messageService.add({ severity: 'error', summary: 'Ошибка', detail: `Пожалуйста, заполните все обязательные поля` })
            }
        } else {
            this.confirmDialog.confirmChangePassword()
        }
    }

    changePassword(event?: boolean) {
        if(event){
            this.disableSubmitBTN = true
            this.loadingService.setIsLoadingTrue()
            this.authService.changePassword(this.changePasswordForm.value).subscribe(() => {
                this.messageService.add({ severity: 'contrast', summary: 'Confirmed', detail: `Password changed successfully` });
                this.loadingService.setIsloadingFalse()
                setTimeout(() => {
                    this.disableSubmitBTN = false
                    this.authService.logOut()
                    this.router.navigate(['/auth/login']).then(r=>r)
                }, 2000)
            })
            this.enableSubmitBtnIfError()
        }
    }

    get checkPasswords(): boolean {
        return this.changePasswordForm.get('new_password')?.value === this.changePasswordForm.get('re_new_password')?.value
    }
    
    private enableSubmitBtnIfError(): void {
        this.errorService.error$.subscribe(data => {
            if (data) {
                this.disableSubmitBTN = false
            }
        })
        
    }
}
