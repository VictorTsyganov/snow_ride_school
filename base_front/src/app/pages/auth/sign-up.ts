import { Component, inject, OnInit, ViewChild, effect, AfterViewInit } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { CheckboxModule } from 'primeng/checkbox';
import { InputTextModule } from 'primeng/inputtext';
import { PasswordModule } from 'primeng/password';
import { RippleModule } from 'primeng/ripple';
import { AuthService } from '@services/auth.service';
import { DialogModule } from "primeng/dialog";
import { Toast } from "primeng/toast";
import { MessageService } from 'primeng/api';
import { LayoutService } from '../../layout/service/layout.service';
import { CommonModule } from '@angular/common';
import { SelectModule } from 'primeng/select';
import { AddUserMessangerForm } from "@pages/components/add-user-messanger-form/add-user-messanger-form";
import { TooltipModule } from 'primeng/tooltip';
import { Dispatcher } from '@ngrx/signals/events';
import { createAuthUserInfo, deleteAuthUserInfo, loadAuthUserInfo, updateAuthUserInfo } from './store/uesr-api-events';
import { AuthUserState } from './store/user-state';
import { ConfigService } from '@services/config.service';
import { Router, RouterModule } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';
import { ImageCroppedEvent, ImageCropperComponent, LoadedImage } from 'ngx-image-cropper';


@Component({
    selector: 'app-sign-up',
    standalone: true,
    imports: [
        CommonModule,
        ButtonModule,
        CheckboxModule,
        InputTextModule,
        PasswordModule,
        RouterModule,
        FormsModule,
        RippleModule,
        ReactiveFormsModule,
        DialogModule,
        Toast,
        SelectModule,
        AddUserMessangerForm,
        TooltipModule,
        TranslateModule,
        ImageCropperComponent
    ],
    providers: [MessageService],
    styleUrl: './forms-style.scss',
    template: `<div id="pageTop" aria-hidden="true"></div>
    <p-toast style="width: 300px;" />
    <p-dialog 
        header="{{layoutService.isEnLanguage()? 'Crop image' : 'Обрезать изображение'}}" 
        [(visible)]="showCropperDialog" 
        [modal]="true" 
        [style]="{maxWidth: '500px', maxHeight: '800px'}" 
        [closable]="false">
        
        <div class="cropper-wrapper" style="max-height: 600px;">
            <image-cropper
            [imageChangedEvent]="imageChangedEvent"
            [maintainAspectRatio]="true"
            [aspectRatio]="450 / 700"
            format="png"
            (imageCropped)="imageCropped($event)">
            </image-cropper>
        </div>
        <ng-template pTemplate="footer" class="pt-3">
            <p-button 
            label="{{layoutService.isEnLanguage()? 'Cancel' : 'Отмена'}}" 
            icon="pi pi-times" 
            severity="secondary" 
            (onClick)="cancelCrop()">
            </p-button>
            <p-button 
            label="{{layoutService.isEnLanguage()? 'Apply' : 'Применить'}}" 
            icon="pi pi-check" 
            (onClick)="saveCroppedImage()">
            </p-button>
        </ng-template>
        </p-dialog>
        <p-dialog header="{{'SIGN_UP.CONFIRM_DELETE_PROFILE_DIALOG_HEADER' | translate}}" [modal]="true" [(visible)]="visible_del_profile_dialog" [style]="{ width: '35rem' }">
            <span class="p-text-secondary block mb-8">{{'SIGN_UP.CONFIRM_DELETE_PROFILE_DIALOG_INFO' | translate}}</span>
            <form 
                [formGroup]="deleteProfileForm"
                class="flex items-center gap-4 mb-8"
            >
                <label for="current_password" class="font-semibold w-24">{{'SIGN_UP.CONFIRM_DELETE_PROFILE_DIALOG_FORM.PASSWORD_LABEL' | translate}}</label>
                <input pInputText id="current_password" class="flex-auto w-full" autocomplete="off" placeholder="{{'SIGN_UP.CONFIRM_DELETE_PROFILE_DIALOG_FORM.PASSWORD_PLACEHOLDER' | translate}}" formControlName="current_password"/>
            </form>
            <div class="flex justify-end gap-2">
                <p-button [disabled]="deleteProfileForm.invalid" label="{{'SIGN_UP.CONFIRM_DELETE_PROFILE_DIALOG_FORM.SUBMIT_DELETE_PROFILE_BTN_LABEL' | translate}}" (click)="deleteAuthUserProfile()" />
            </div>
        </p-dialog>
        <div class="flex items-center justify-center overflow-hidden">
            <div class="flex flex-col items-center justify-center">
                <div style="border-radius: 56px; padding: 0.3rem; background: var(--primary-color)">
                    <div class="w-full bg-surface-0 dark:bg-surface-900 py-5 px-8 xs:px-10 sm:px-20" style="border-radius: 53px">
                        <div class="text-center mb-8" style="justify-items: center;">
                            <img style="margin-bottom: 1rem;" src="sign_up.ico" alt="Logo">
                            <div class="text-surface-900 dark:text-surface-0 text-3xl mb-4" style="font-weight: 700;">{{pageTitle}}</div>
                        </div>

                        <form 
                            [formGroup]="signUpForm"
                        >
                            <div class="grid grid-cols-12 gap-4">
                                <div class="col-span-12 lg:col-span-6">
                                    <label for="username" class="block text-surface-900 dark:text-surface-0 text-xl font-medium mb-2">{{'SIGN_UP.SIGN_UP_FORM.USERNAME_LABEL' | translate}}</label>
                                    <input pInputText id="username" type="text" placeholder="{{'SIGN_UP.SIGN_UP_FORM.USERNAME_PLACEHOLDER' | translate}}" class="w-full md:w-110 mb-4"
                                        formControlName='username'
                                        [invalid]="signUpForm.get('username')?.invalid && signUpForm.get('username')?.touched"
                                    />
                                    <label for="email" class="block text-surface-900 dark:text-surface-0 text-xl font-medium mb-2">{{'SIGN_UP.SIGN_UP_FORM.EMAIL_LABEL' | translate}}</label>
                                    <input pInputText id="email" type="text" placeholder="{{'SIGN_UP.SIGN_UP_FORM.EMAIL_PLACEHOLDER' | translate}}" class="w-full md:w-110 mb-4"
                                        formControlName="email"
                                        [invalid]="signUpForm.get('email')?.invalid && signUpForm.get('email')?.touched"
                                    />
                                    <label for="phone" class="block text-surface-900 dark:text-surface-0 text-xl font-medium mb-2">{{'SIGN_UP.SIGN_UP_FORM.PHONE_LABEL' | translate}}</label>
                                    <input pInputText id="phone" type="text" placeholder="{{'SIGN_UP.SIGN_UP_FORM.PHONE_PLACEHOLDER' | translate}}" class="w-full md:w-110 mb-4"
                                        formControlName="phone"
                                        [invalid]="signUpForm.get('phone')?.invalid && signUpForm.get('phone')?.touched"
                                    />
                                    @if(!authService.isAuthenticated()){
                                        <label for="password" class="block text-surface-900 dark:text-surface-0 font-medium text-xl mb-2">{{'SIGN_UP.SIGN_UP_FORM.PASSWORD_LABEL' | translate}}</label>
                                        <p-password id="password"placeholder="{{'SIGN_UP.SIGN_UP_FORM.PASSWORD_PLACEHOLDER' | translate}}" [toggleMask]="true" styleClass="mb-4" [fluid]="true" [feedback]="false"
                                            formControlName='password'
                                            [invalid]="signUpForm.get('password')?.invalid && signUpForm.get('password')?.touched"
                                        ></p-password>
                                    }
                                </div>
                                <div class="col-span-12 lg:col-span-6">
                                    <label for="first_name" class="block text-surface-900 dark:text-surface-0 text-xl font-medium mb-2">{{'SIGN_UP.SIGN_UP_FORM.FIRST_NAME_LABEL' | translate}}</label>
                                    <input pInputText id="first_name" type="text" placeholder="{{'SIGN_UP.SIGN_UP_FORM.FIRST_NAME_PLACEHOLDER' | translate}}" class="w-full md:w-110 mb-4"
                                        formControlName="first_name" 
                                        [invalid]="signUpForm.get('first_name')?.invalid && signUpForm.get('first_name')?.touched"
                                    />

                                    <label for="last_name" class="block text-surface-900 dark:text-surface-0 text-xl font-medium mb-2">{{'SIGN_UP.SIGN_UP_FORM.LAST_NAME_LABEL' | translate}}</label>
                                    <input pInputText id="last_name" type="text" placeholder="{{'SIGN_UP.SIGN_UP_FORM.LAST_NAME_PLACEHOLDER' | translate}}" class="w-full md:w-110 mb-4"
                                        formControlName="last_name"
                                        [invalid]="signUpForm.get('last_name')?.invalid && signUpForm.get('last_name')?.touched"
                                    />

                                    <label for="role" class="block text-surface-900 dark:text-surface-0 text-xl font-medium mb-2">{{'SIGN_UP.SIGN_UP_FORM.ROLE_LABEL' | translate}}</label>
                                    <p-select [options]="roles" id="role" type="text" placeholder="{{'SIGN_UP.SIGN_UP_FORM.ROLE_PLACEHOLDER' | translate}}" class="w-full md:w-110 mb-4"
                                        formControlName="role"
                                        [optionLabel]="layoutService.isEnLanguage() ? 'name' : 'ru_name'"
                                        optionValue="code"
                                        panelStyleClass="custom-select-panel"
                                        [invalid]="signUpForm.get('role')?.invalid && signUpForm.get('role')?.touched"
                                    />
                                    
                                    <div class="mb-8">
                                        @if(!authService.isAuthenticated()){
                                            <label for="re_password" class="block text-surface-900 dark:text-surface-0 font-medium text-xl mb-2">{{'SIGN_UP.SIGN_UP_FORM.CONFIRM_PASSWORD_LABEL' | translate}}</label>
                                            <p-password id="re_password" placeholder="{{'SIGN_UP.SIGN_UP_FORM.CONFIRM_PASSWORD_PLACEHOLDER' | translate}}" [toggleMask]="true" class="w-full md:w-110" [fluid]="true" [feedback]="false"
                                                formControlName='re_password'
                                                [invalid]="signUpForm.get('password')?.invalid && signUpForm.get('password')?.touched || !checkPasswords && signUpForm.get('re_password')?.touched"
                                            ></p-password>

                                            @if(!checkPasswords){
                                            <small [style]="{color: 'var(--p-inputtext-invalid-border-color)'}">{{'SIGN_UP.SIGN_UP_FORM.MATCH_PASSWORD_ERROR' | translate}}</small>
                                            }
                                        }
                                    </div>
                                </div>
                            </div>
                        </form>
                        <app-add-user-messanger-form></app-add-user-messanger-form>
                        @if(imageHasBeenSelected){<h4>{{'SIGN_UP.USER_IMAGE_LABEL_FOR_CROPPING' | translate}}</h4>} @else {
                            <h4>{{'SIGN_UP.USER_IMAGE_LABEL' | translate}}</h4>
                        }
                        @if(authUserState.authUser().existing_image && !delPhoto){
                            <div class="flex justify-left flex-wrap" style="max-width: 840px;">
                                <div class="flex gap-1 items-center mb-2">
                                    <img [src]="configService.setBackendEndpoint(authUserState.authUser().small_thumbnail)" alt="User image">
                                    <button
                                        class="smallBTN layout-topbar-action "
                                        pTooltip="{{layoutService.isEnLanguage() ? 'Delete photo' : 'Удалить фото'}}" 
                                        tooltipPosition="bottom"
                                        (click)="deletePhoto()"
                                    >
                                        <i class="pi pi pi-times smallIconBTN"></i>
                                    </button>
                                </div>
                            </div>
                        } @else {
                            <form id="imageForm">
                                <div class="flex justify-between">
                                    <div>
                                        @for(imageName of uploadedFileNames; track imageName) {
                                            <p class="mb-02">{{imageName}}</p>
                                        }
                                    </div>
                                    <div>
                                        <input id="" type="file" style="display: none;"
                                            (change)="onFileSelected($event)" #fileUpload>
                                        <div>
                                            <button
                                                class="middleBTN layout-topbar-action "
                                                type="button"
                                                pTooltip="{{layoutService.isEnLanguage() ? 'Add photo' : 'Добавить фото'}}" 
                                                tooltipPosition="bottom"
                                                (click)="fileUpload.click()"
                                                [disabled]="uploadedFiles.length > 0"
                                            >
                                                <i class="pi pi-plus-circle smallIconBTN" [ngClass]="{'p-disabled': uploadedFiles.length > 0}">{{layoutService.isEnLanguage() ? ' Photo' : ' Фото'}}</i>
                                            </button>
                                            <button
                                                class="middleBTN layout-topbar-action "
                                                type="reset"
                                                pTooltip="{{layoutService.isEnLanguage() ? 'Clear photo' : 'Очистить фото'}}" 
                                                tooltipPosition="bottom"
                                                (click)="clearFileSelected()"
                                                [disabled]="uploadedFiles.length === 0"
                                            >
                                                <i class="pi pi pi-times smallIconBTN" [ngClass]="{'p-disabled': uploadedFiles.length === 0}">{{layoutService.isEnLanguage() ? ' Photo' : ' Фото'}}</i>
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </form>
                            @if(croppedImage){<div class="mb-3">
                            <h4>{{'SIGN_UP.USER_IMAGE_LABEL_FOR_LOADING' | translate}}:</h4>
                                <img [src]="croppedImage" style="max-width: 200px; border-radius: 4px; box-shadow: 0 4px 6px rgba(0,0,0,0.1);" />
                            </div>}
                        }
                         <div class="flex btn-direction justify-between items-center">
                            <p-button
                                label="{{signUpBtnTitile}}"
                                type="submit"
                                class="btn-mb"
                                [disabled]="authUserState.isLoading()"
                                (click)="signUp()"
                            ></p-button>
                            @if(authService.isAuthenticated()){
                                <p-button
                                    label="{{layoutService.isEnLanguage() ? 'Change password' : 'Изменить пароль'}}"
                                    class="btn-mb"
                                    routerLink="/change-password"
                                ></p-button>
                                <button
                                    class="layout-topbar-action"
                                    pTooltip="{{layoutService.isEnLanguage() ? 'Delete user profile' : 'Удалить профиль пользователя'}}" 
                                    tooltipPosition="top"
                                    (click)="visible_del_profile_dialog = true"
                                >
                                    <i class="pi pi pi-times"></i>
                                </button>
                            }
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `
})
export class SignUp implements OnInit, AfterViewInit {
    @ViewChild(AddUserMessangerForm) addUserMessangerForm!: AddUserMessangerForm

    showCropperDialog: boolean = false
    imageChangedEvent: any = '';
    croppedImage: any = '';
    imageHasBeenSelected: boolean = false
    public finalImageFile: File | null = null;

    visible_del_profile_dialog: boolean = false
    uploadedFiles: File[] = [];
    uploadedFileNames: string[] = [];
    countUploadedFileNames: number = 3
    delPhoto: boolean = false

    private formBuilder = inject(FormBuilder)
    public authService = inject(AuthService)
    private messageService = inject(MessageService)
    public layoutService = inject(LayoutService)
    readonly dispatcher = inject(Dispatcher)
    public authUserState = inject(AuthUserState)
    public configService = inject(ConfigService)
    private router = inject(Router)

    roles = [
        { name: 'Rider', ru_name: 'Райдер', code: 'rider' },
        { name: 'Instructor', ru_name: 'Инструктор', code: 'instructor' }
    ]

    signUpForm: FormGroup = this.formBuilder.group({
        id: [''],
        username: ['', [Validators.required]],
        email: ['', [Validators.required, Validators.email]],
        first_name: ['', [Validators.required]],
        last_name: ['', [Validators.required]],
        phone: ['', [Validators.pattern('^\\+7\\d{10}$')]],
        role: ['', [Validators.required]],
        password: ['', [Validators.required]],
        re_password: ['', [Validators.required]]
    })

    deleteProfileForm: FormGroup = this.formBuilder.group({
        current_password: ['', [Validators.required]],
    })

    constructor() {
        effect(() => {
            if (this.authUserState.successUpdate()) {
                this.delPhoto = false
                this.clearFileSelected()
                this.router.navigate(['/posts']).then(r => r)
            }
            if (this.authUserState.successDelete()) {
                this.authUserState.reset()
                this.authService.logOut()
                this.router.navigate(['']).then(r => r)
            }
        })
        if (this.authService.isAuthenticated()) {
            this.dispatcher.dispatch(loadAuthUserInfo())
        }
    }

    ngOnInit(): void {
        if (this.authService.isAuthenticated()) {
            this.signUpForm.controls['username'].disable()
            setTimeout(() => {
                let authUser = this.authUserState.authUser()
                this.signUpForm.get('username')?.setValue(authUser.username)
                this.signUpForm.get('email')?.setValue(authUser.email)
                this.signUpForm.get('phone')?.setValue(authUser.phone)
                this.signUpForm.get('first_name')?.setValue(authUser.first_name)
                this.signUpForm.get('last_name')?.setValue(authUser.last_name)
                this.signUpForm.get('role')?.setValue(authUser.role)
                this.signUpForm.removeControl('password')
                this.signUpForm.removeControl('re_password')
                if (authUser?.messangers.length > 0) {
                    for (let messanger of authUser.messangers) {
                        this.addUserMessangerForm.messangers.push(this.formBuilder.group({
                            messanger_name: [messanger.messanger_name, [Validators.required]],
                            icon: [messanger.icon, [Validators.required]],
                            link: [messanger.link, [Validators.required]],
                            info: [messanger.info],
                            ru_info: [messanger.ru_info]
                        }))
                    }
                }
            }, 1000)
        }
    }

    ngAfterViewInit(): void {
        setTimeout(() => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        }, 500);
    }

    imageCropped(event: ImageCroppedEvent) {
        this.croppedImage = event.objectUrl || event.base64;
        if (event.blob) {
            const fileType = event.blob.type || 'image/png';
            this.finalImageFile = new File([event.blob], 'cropped_image.png', { type: fileType });
        }
    }

    saveCroppedImage() {
        this.showCropperDialog = false;
    }

    cancelCrop() {
        this.showCropperDialog = false;
        this.imageChangedEvent = '';
        this.croppedImage = ''
        this.finalImageFile = null;
    }

    signUp() {
        this.signUpForm.markAllAsTouched()
        this.addUserMessangerForm.getFormData()
        if (this.signUpForm.invalid || this.addUserMessangerForm.userMessangersForm.invalid) {
            if (this.layoutService.isEnLanguage()) {
                this.messageService.add({ severity: 'error', summary: 'Error', detail: `Please fill in all required fields` })
            } else {
                this.messageService.add({ severity: 'error', summary: 'Ошибка', detail: `Пожалуйста, заполните все обязательные поля` })
            }
        } else {
            if (this.authService.isAuthenticated()) {
                this.dispatcher.dispatch(updateAuthUserInfo(this.createFormDataForUpdate()))
            } else {
                this.dispatcher.dispatch(createAuthUserInfo(this.createFormData()))
            }
        }
    }

    private createFormData(): FormData {
        const formData = new FormData()
        formData.append('username', this.signUpForm.get('username')?.value)
        formData.append('email', this.signUpForm.get('email')?.value)
        formData.append('first_name', this.signUpForm.get('first_name')?.value)
        formData.append('last_name', this.signUpForm.get('last_name')?.value)
        formData.append('phone', this.signUpForm.get('phone')?.value)
        formData.append('role', this.signUpForm.get('role')?.value)
        formData.append('password', this.signUpForm.get('password')?.value)
        if (this.finalImageFile) {
            formData.append('user_image', this.finalImageFile);
        }
        if (this.addUserMessangerForm.messangers.value.length > 0) {
            for (let messanger in this.addUserMessangerForm.messangers.value) {
                formData.append('messangers', JSON.stringify(this.addUserMessangerForm.messangers.value[messanger]))
            }
        }
        return formData
    }

    private createFormDataForUpdate(): FormData {
        const formData = new FormData()
        formData.append('username', this.signUpForm.get('username')?.value)
        formData.append('email', this.signUpForm.get('email')?.value)
        formData.append('first_name', this.signUpForm.get('first_name')?.value)
        formData.append('last_name', this.signUpForm.get('last_name')?.value)
        formData.append('phone', this.signUpForm.get('phone')?.value)
        formData.append('role', this.signUpForm.get('role')?.value)
        formData.append('del_image', this.delPhoto.toString())
        if (this.finalImageFile) {
            formData.append('user_image', this.finalImageFile);
        } else if (this.imageHasBeenSelected) {
            formData.append('user_image', '');
        } else {
            for (let file in this.uploadedFiles) {
                if (typeof this.uploadedFiles[file] === 'object') {
                    formData.append('user_image', this.uploadedFiles[file])
                }
            }
        }
        if (this.addUserMessangerForm.messangers.value.length > 0) {
            for (let messanger in this.addUserMessangerForm.messangers.value) {
                formData.append('update_messangers', JSON.stringify(this.addUserMessangerForm.messangers.value[messanger]))
            }
        }
        return formData
    }

    get pageTitle(): string {
        if (this.authService.isAuthenticated()) {
            return this.layoutService.isEnLanguage() ? 'Change user data' : 'Изменить данные пользователя'
        } else {
            return this.layoutService.isEnLanguage() ? 'Sign up to continue' : 'Зарегистрируйтесь, чтобы продолжить'
        }
    }

    get signUpBtnTitile(): string {
        if (this.authService.isAuthenticated()) {
            return this.layoutService.isEnLanguage() ? 'Save changes' : 'Сохранить изменения'
        } else {
            return this.layoutService.isEnLanguage() ? 'Sign up' : 'Зарегистрироваться'
        }
    }

    get checkPasswords(): boolean {
        return this.signUpForm.get('password')?.value === this.signUpForm.get('re_password')?.value
    }

    onFileSelected(event: any) {
        let count = 0
        for (let file in event.target.files) {
            if (typeof event.target.files[file] === 'object') {
                this.imageChangedEvent = event;
                this.showCropperDialog = true;
                this.imageHasBeenSelected = true
                this.uploadedFiles.push(event.target.files[file])
                count++
                if (count < this.countUploadedFileNames) {
                    event.target.files[file].name.length > 10 ?
                        this.uploadedFileNames.push(event.target.files[file].name.slice(0, 10) + '...') :
                        this.uploadedFileNames.push(event.target.files[file].name)
                } else if (count === this.countUploadedFileNames) {
                    this.uploadedFileNames.push('.................')
                }

            }
        }
    }
    clearFileSelected() {
        this.uploadedFileNames = []
        this.uploadedFiles = []
        this.croppedImage = ''
        this.imageHasBeenSelected = false
    }

    deletePhoto() {
        this.delPhoto = true
    }

    deleteAuthUserProfile() {
        this.dispatcher.dispatch(deleteAuthUserInfo(this.deleteProfileForm.value))
    }

}
