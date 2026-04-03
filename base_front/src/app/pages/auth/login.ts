import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { CheckboxModule } from 'primeng/checkbox';
import { InputTextModule } from 'primeng/inputtext';
import { PasswordModule } from 'primeng/password';
import { RippleModule } from 'primeng/ripple';
import { AuthService } from '@services/auth.service';
import { DialogModule } from "primeng/dialog";
import { Toast } from "primeng/toast";
import { MessageService } from 'primeng/api';
import { LoadingService } from '../../layout/service/loading.service';
import { LayoutService } from '../../layout/service/layout.service';
import { CommonModule } from '@angular/common';
import { TranslateModule } from '@ngx-translate/core';

@Component({
    selector: 'app-login',
    standalone: true,
    imports: [
        CommonModule,
        ButtonModule,
        CheckboxModule,
        InputTextModule,
        PasswordModule,
        FormsModule,
        RouterModule,
        RippleModule,
        ReactiveFormsModule,
         DialogModule,
         Toast,
         TranslateModule
    ],
    providers: [MessageService],
    styleUrl: './forms-style.scss',
    template: `<p-toast style="width: 300px;" />
        <p-dialog header="{{'LOGIN.RESET_PASSWORD_HEADER' | translate}}" [modal]="true" [(visible)]="visible_email_dialog" [style]="{ width: '35rem' }">
            <span class="p-text-secondary block mb-8">{{'LOGIN.RESET_PASSWORD_HEADER_INFO' | translate}}</span>
            <form 
                [formGroup]="resetPasswordForm"
                class="flex items-center gap-4 mb-8"
            >
                <label for="email" class="font-semibold w-24">{{'LOGIN.RESET_PASSWORD_FORM.EMAIL_LABEL' | translate}}</label>
                <input pInputText id="email" class="flex-auto w-full" autocomplete="off" placeholder="{{'LOGIN.RESET_PASSWORD_FORM.EMAIL_PLACEHOLDER' | translate}}" formControlName="email"/>
            </form>
            <div class="flex justify-end gap-2">
                <p-button [disabled]="resetPasswordForm.invalid" label="{{'LOGIN.RESET_PASSWORD_FORM.SUBMIT_BTN_LABEL' | translate}}" (click)="resetPassword()" />
            </div>
        </p-dialog>
        <div class="flex items-center justify-center overflow-hidden">
            <div class="flex flex-col items-center justify-center">
                <div style="border-radius: 56px; padding: 0.3rem; background: var(--primary-color)">
                    <div class="w-full bg-surface-0 dark:bg-surface-900 py-5 px-8 xs:px-10 sm:px-20" style="border-radius: 53px">
                        <div class="text-center mb-8" style="justify-items: center;">
                            <img style="margin-bottom: 1rem;" src="favicon.ico" alt="Logo">
                            <div class="text-surface-900 dark:text-surface-0 text-3xl mb-4" style="font-weight: 700;">{{'LOGIN.HEADER' | translate}}</div>
                        </div>

                        <form 
                            [formGroup]="authForm"
                            (ngSubmit)="login()"
                        >
                            <label for="username" class="block text-surface-900 dark:text-surface-0 text-xl font-medium mb-2">{{'LOGIN.LOGIN_FORM.USERNAME_LABEL' | translate}}</label>
                            <input pInputText id="username" type="text" placeholder="{{'LOGIN.LOGIN_FORM.USERNAME_PLACEHOLDER' | translate}}" class="w-full md:w-120 mb-8"
                                formControlName='username'
                                [invalid]="authForm.get('username')?.invalid && authForm.get('username')?.touched"
                            />

                            <label for="password" class="block text-surface-900 dark:text-surface-0 font-medium text-xl mb-2">{{'LOGIN.LOGIN_FORM.PASSWORD_LABEL' | translate}}</label>
                            <p-password id="password"placeholder="{{'LOGIN.LOGIN_FORM.PASSWORD_PLACEHOLDER' | translate}}" [toggleMask]="true" styleClass="mb-4" [fluid]="true" [feedback]="false"
                                formControlName='password'
                                [invalid]="authForm.get('password')?.invalid && authForm.get('password')?.touched"
                            ></p-password>

                            <div class="flex btn-direction justify-between align-middle mb-8">
                                <p-button class="btn-mb" label="{{'LOGIN.LOGIN_FORM.SUBMIT_SIGN_IN_BTN_LABEL' | translate}}" type="submit"></p-button>
                                <p-button class="btn-mb" label="{{'LOGIN.LOGIN_FORM.SUBMIT_SIGN_UP_BTN_LABEL' | translate}}" type="button" routerLink="/auth/sign-up"></p-button>
                                <p-button
                                    class="btn-mb"
                                    label="{{'LOGIN.LOGIN_FORM.FORGOT_PASSWORD_LABEL' | translate}}"
                                    link (click)="visible_email_dialog = true"
                                    [style]="{fontSize: 'large'}"
                                />
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    `
})
export class Login {

    visible_email_dialog: boolean = false

    private formBuilder = inject(FormBuilder)
    private router = inject(Router)
    private authService = inject(AuthService)
    private messageService = inject(MessageService)
    public loadingService = inject(LoadingService)
    public layoutService = inject(LayoutService)

    authForm: FormGroup = this.formBuilder.group({
        username: ['', [Validators.required]],
        password: ['', [Validators.required]],
    })

    resetPasswordForm: FormGroup = this.formBuilder.group({
        email: ['', [Validators.required, Validators.email]],
    })

    login() {
        this.authForm.markAllAsTouched()
        if (this.authForm.invalid) {
            if(this.layoutService.isEnLanguage()) {
                this.messageService.add({ severity: 'error', summary: 'Error', detail: `Please fill in all required fields` })
            } else {
                this.messageService.add({ severity: 'error', summary: 'Ошибка', detail: `Пожалуйста, заполните все обязательные поля` })
            }
        } else {
            this.loadingService.setIsLoadingTrue()
            this.authService.login(this.authForm.value).subscribe(() => {
                this.authService.getAuthUserInfo().subscribe(() => {
                    this.loadingService.setIsloadingFalse()
                    this.router.navigate(['/posts']).then(r=>r)
                })
            })
        }
    }

    resetPassword() {
        this.authService.resetPassword(this.resetPasswordForm.value).subscribe(() => {
            this.visible_email_dialog = false
            if(this.layoutService.isEnLanguage()) {
                this.messageService.add({ severity: 'contrast', summary: 'Confirmed', detail: `Check your email` })
            } else {
                this.messageService.add({ severity: 'contrast', summary: 'Подтверждено', detail: `Проверьте вашу почту` })
            }
            
            this.resetPasswordForm.reset()
        })
    }
    
}
