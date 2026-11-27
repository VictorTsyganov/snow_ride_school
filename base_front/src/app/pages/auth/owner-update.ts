import { Component, effect, inject, OnInit } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { CheckboxModule } from 'primeng/checkbox';
import { InputTextModule } from 'primeng/inputtext';
import { RippleModule } from 'primeng/ripple';
import { TooltipModule } from 'primeng/tooltip';
import { TextareaModule } from 'primeng/textarea';
import { CommonModule } from '@angular/common';
import { ImageInterface } from '@models/project';
import { ConfigService } from '@services/config.service';
import { OwnerSiteState } from '../../layout/store/owner-site-state';
import { MessageService } from 'primeng/api';
import { Toast } from "primeng/toast";
import { LayoutService } from '../../layout/service/layout.service';
import { Dispatcher } from '@ngrx/signals/events';
import { loadOwnerSite, updateOwnerSite } from '../../layout/store/owner-site-api-events';
import { LoadingService } from '../../layout/service/loading.service';
import { ErrorService } from '@services/error.service';
import { TranslateModule } from '@ngx-translate/core';
import { RadioButtonModule } from 'primeng/radiobutton';

const MAX_MESSANGERS = 5;

@Component({
    selector: 'app-owner-update',
    standalone: true,
    imports: [
        ButtonModule,
        CheckboxModule,
        InputTextModule,
        TextareaModule,
        FormsModule,
        RouterModule,
        RippleModule,
        ReactiveFormsModule,
        TooltipModule,
        CommonModule,
        Toast,
        TranslateModule,
        RadioButtonModule
    ],
    providers: [MessageService],
    styleUrl: './forms-style.scss',
    template: `<div id="pageTop" aria-hidden="true"></div>
        <p-toast style="width: 300px;" />
        <div class="flex items-center justify-center overflow-hidden">
            <div class="flex flex-col items-center justify-center">
                <div style="border-radius: 56px; padding: 0.3rem; background: var(--primary-color)">
                    <div class="w-full bg-surface-0 dark:bg-surface-900 py-5 px-8 xs:px-10 sm:px-20" style="border-radius: 53px">
                        <div class="text-center mb-8" style="justify-items: center;">
                            <img style="margin-bottom: 1rem;" src="sign_up.ico" alt="Logo">
                            <div class="text-surface-900 dark:text-surface-0 text-3xl mb-4" style="font-weight: 700;">{{ 'OWNER_UPDATE.LABEL' | translate }}</div>
                            <span class="text-surface-900 dark:text-surface-0 text-3xl">{{ 'OWNER_UPDATE.OWNER_UPDATE_FORM_INFO' | translate }}</span>
                        </div>

                        <form 
                            [formGroup]="updateOwnerForm"
                        >
                            
                            <h4 style="text-align: end;">{{'OWNER_UPDATE.OWNER_UPDATE_FORM.FORM_LABEL' | translate}}</h4>
                            <div class="grid grid-cols-12 gap-4">
                                <div class="col-span-12 lg:col-span-6">
                                    <label for="label" class="block text-surface-900 dark:text-surface-0 text-xl font-medium mb-2">{{'OWNER_UPDATE.OWNER_UPDATE_FORM.LABEL' | translate}}</label>
                                    <input pInputText id="label" type="text" placeholder="{{'OWNER_UPDATE.OWNER_UPDATE_FORM.PLACEHOLDER' | translate}}"
                                        formControlName="label"
                                        class="w-full md:w-110 mb-4"
                                        [invalid]="updateOwnerForm.get('label')?.invalid && updateOwnerForm.get('label')?.touched"
                                    />

                                    <label for="ru_label" class="block text-surface-900 dark:text-surface-0 text-xl font-medium mb-2">{{'OWNER_UPDATE.OWNER_UPDATE_FORM.RU_LABEL' | translate}}</label>
                                    <input pInputText id="ru_label" type="text" placeholder="{{'OWNER_UPDATE.OWNER_UPDATE_FORM.RU_PLACEHOLDER' | translate}}"
                                        formControlName="ru_label"
                                        class="w-full md:w-110 mb-4"
                                        [invalid]="updateOwnerForm.get('ru_label')?.invalid && updateOwnerForm.get('ru_label')?.touched"
                                    />
                                </div>
                                <div class="col-span-12 lg:col-span-6" formGroupName="user">
                                    <label for="username" class="block text-surface-900 dark:text-surface-0 text-xl font-medium mb-2">{{'OWNER_UPDATE.OWNER_UPDATE_FORM.USERNAME' | translate}}</label>
                                    <input pInputText id="username" type="text" placeholder="{{'OWNER_UPDATE.OWNER_UPDATE_FORM.USERNAME_PLACEHOLDER' | translate}}"
                                        formControlName="username"
                                        class="w-full md:w-110 mb-4"
                                        [invalid]="updateOwnerForm.get('user')?.get('username')?.invalid && updateOwnerForm.get('user')?.get('username')?.touched"
                                    />

                                    <label for="email" class="block text-surface-900 dark:text-surface-0 text-xl font-medium mb-2">{{'OWNER_UPDATE.OWNER_UPDATE_FORM.EMAIL' | translate}}</label>
                                    <input pInputText id="email" type="text" placeholder="{{'OWNER_UPDATE.OWNER_UPDATE_FORM.EMAIL_PLACEHOLDER' | translate}}"
                                        formControlName="email"
                                        class="w-full md:w-110 mb-4"
                                        [invalid]="updateOwnerForm.get('user')?.get('email')?.invalid && updateOwnerForm.get('user')?.get('email')?.touched"
                                    />

                                    <label for="phone" class="block text-surface-900 dark:text-surface-0 text-xl font-medium mb-2">{{'OWNER_UPDATE.OWNER_UPDATE_FORM.PHONE' | translate}}</label>
                                    <input pInputText id="phone" type="text" placeholder="{{'OWNER_UPDATE.OWNER_UPDATE_FORM.PHONE_PLACEHOLDER' | translate}}"
                                        formControlName="phone"
                                        class="w-full md:w-110 mb-4"
                                        [invalid]="updateOwnerForm.get('user')?.get('phone')?.invalid && updateOwnerForm.get('user')?.get('phone')?.touched"
                                    />

                                    <label for="first_name" class="block text-surface-900 dark:text-surface-0 text-xl font-medium mb-2">{{'OWNER_UPDATE.OWNER_UPDATE_FORM.FIRST_NAME' | translate}}</label>
                                    <input pInputText id="first_name" type="text" placeholder="{{'OWNER_UPDATE.OWNER_UPDATE_FORM.FIRST_NAME_PLACEHOLDER' | translate}}"
                                        formControlName="first_name"
                                        class="w-full md:w-110 mb-4"
                                        [invalid]="updateOwnerForm.get('user')?.get('first_name')?.invalid && updateOwnerForm.get('user')?.get('first_name')?.touched"
                                    />

                                    <label for="last_name" class="block text-surface-900 dark:text-surface-0 text-xl font-medium mb-2">{{'OWNER_UPDATE.OWNER_UPDATE_FORM.LAST_NAME' | translate}}</label>
                                    <input pInputText id="last_name" type="text" placeholder="{{'OWNER_UPDATE.OWNER_UPDATE_FORM.LAST_NAME_PLACEHOLDER' | translate}}"
                                        formControlName="last_name"
                                        class="w-full md:w-110 mb-4"
                                        [invalid]="updateOwnerForm.get('user')?.get('last_name')?.invalid && updateOwnerForm.get('user')?.get('last_name')?.touched"
                                    />

                                    <label for="ru_first_name" class="block text-surface-900 dark:text-surface-0 text-xl font-medium mb-2">{{'OWNER_UPDATE.OWNER_UPDATE_FORM.RU_FIRST_NAME' | translate}}</label>
                                    <input pInputText id="ru_first_name" type="text" placeholder="{{'OWNER_UPDATE.OWNER_UPDATE_FORM.RU_FIRST_NAME_PLACEHOLDER' | translate}}"
                                        formControlName="ru_first_name"
                                        class="w-full md:w-110 mb-4"
                                        [invalid]="updateOwnerForm.get('user')?.get('ru_first_name')?.invalid && updateOwnerForm.get('user')?.get('ru_first_name')?.touched"
                                    />

                                    <label for="ru_last_name" class="block text-surface-900 dark:text-surface-0 text-xl font-medium mb-2">{{'OWNER_UPDATE.OWNER_UPDATE_FORM.RU_LAST_NAME' | translate}}</label>
                                    <input pInputText id="ru_last_name" type="text" placeholder="{{'OWNER_UPDATE.OWNER_UPDATE_FORM.RU_LAST_NAME_PLACEHOLDER' | translate}}"
                                        formControlName="ru_last_name"
                                        class="w-full md:w-110 mb-4"
                                        [invalid]="updateOwnerForm.get('user')?.get('ru_last_name')?.invalid && updateOwnerForm.get('user')?.get('ru_last_name')?.touched"
                                    />

                                    <label for="role" class="block text-surface-900 dark:text-surface-0 text-xl font-medium mb-2">{{'OWNER_UPDATE.OWNER_UPDATE_FORM.ROLE' | translate}}</label>
                                    <input pInputText id="role" type="text" placeholder="{{'OWNER_UPDATE.OWNER_UPDATE_FORM.ROLE_PLACEHOLDER' | translate}}"
                                        formControlName="role"
                                        class="w-full md:w-110 mb-4"
                                        [invalid]="updateOwnerForm.get('user')?.get('role')?.invalid && updateOwnerForm.get('user')?.get('role')?.touched"
                                    />
                                </div>
                            </div>
                            @if(messangers.value.length > 0){
                                <h4 style="text-align: end;">{{'OWNER_UPDATE.OWNER_UPDATE_FORM.MESSENGER.LABEL' | translate}}</h4>
                                <div formArrayName="messangers" class="grid grid-cols-12 gap-4">
                                    <div *ngFor="let messanger of messangers.controls; let index = index" [formGroupName]="index" class="col-span-12 lg:col-span-6">
                                        <label for="messanger_name" class="block text-surface-900 dark:text-surface-0 text-xl font-medium mb-2">{{'OWNER_UPDATE.OWNER_UPDATE_FORM.MESSENGER.NAME' | translate}}</label>
                                        <input pInputText id="messanger_name" type="text" placeholder="{{'OWNER_UPDATE.OWNER_UPDATE_FORM.MESSENGER.NAME_PLACEHOLDER' | translate}}"
                                            formControlName="messanger_name"
                                            class="w-full md:w-110 mb-4"
                                            [invalid]="messanger.get('messanger_name')?.invalid && messanger.get('messanger_name')?.touched"
                                        />

                                        <label for="icon" class="block text-surface-900 dark:text-surface-0 text-xl font-medium mb-2">{{'OWNER_UPDATE.OWNER_UPDATE_FORM.MESSENGER.ICON' | translate}}</label>
                                        <input pInputText id="icon" type="text" placeholder="{{'OWNER_UPDATE.OWNER_UPDATE_FORM.MESSENGER.ICON_PLACEHOLDER' | translate}}"
                                            formControlName="icon"
                                            class="w-full md:w-110 mb-4"
                                            [invalid]="messanger.get('icon')?.invalid && messanger.get('icon')?.touched"
                                        />

                                        <label for="link" class="block text-surface-900 dark:text-surface-0 text-xl font-medium mb-2">{{'OWNER_UPDATE.OWNER_UPDATE_FORM.MESSENGER.LINK' | translate}}</label>
                                        <input pInputText id="link" type="text" placeholder="{{'OWNER_UPDATE.OWNER_UPDATE_FORM.MESSENGER.LINK_PLACEHOLDER' | translate}}"
                                            formControlName="link"
                                            class="w-full md:w-110 mb-4"
                                            [invalid]="messanger.get('link')?.invalid && messanger.get('link')?.touched"
                                        />

                                        <label for="info" class="block text-surface-900 dark:text-surface-0 font-medium text-xl mb-2">{{'OWNER_UPDATE.OWNER_UPDATE_FORM.MESSENGER.INFO' | translate}}</label>
                                        <textarea id="info" placeholder="{{'OWNER_UPDATE.OWNER_UPDATE_FORM.MESSENGER.INFO_PLACEHOLDER' | translate}}" rows="2" pTextarea
                                            formControlName='info'
                                            class="w-full md:w-110 mb-4"
                                            [invalid]="messanger.get('info')?.invalid && messanger.get('info')?.touched">
                                        </textarea>
                                        <div class="flex justify-end">
                                            <button
                                                class="smallBTN layout-topbar-action "
                                                pTooltip="{{layoutService.isEnLanguage()? 'Delete messanger' : 'Удалить мессенджер'}}" 
                                                tooltipPosition="bottom"
                                                (click)="deleteMessanger(index)"
                                            >
                                                <i class="pi pi pi-times smallIconBTN"></i>
                                            </button>
                                        </div>
                                        <hr>
                                    </div>
                                </div>
                            }
                            <div class="flex justify-end">
                                <button
                                    class="middleBTN layout-topbar-action "
                                    pTooltip="{{layoutService.isEnLanguage()? 'Add messanger' : 'Добавить мессенджер'}}" 
                                    tooltipPosition="bottom"
                                    (click)="addMessanger()"
                                >
                                    <i class="pi pi-plus-circle smallIconBTN"> EN</i>
                                </button>
                            </div>
                            @if(ru_messangers.value.length > 0){
                                <h4 style="text-align: end;">{{'OWNER_UPDATE.OWNER_UPDATE_FORM.RU_MESSENGER.RU_LABEL' | translate}}</h4>
                                <div formArrayName="ru_messangers" class="grid grid-cols-12 gap-4">
                                    <div *ngFor="let ru_messanger of ru_messangers.controls; let index = index" [formGroupName]="index" class="col-span-12 lg:col-span-6">
                                        <label for="messanger_name" class="block text-surface-900 dark:text-surface-0 text-xl font-medium mb-2">{{'OWNER_UPDATE.OWNER_UPDATE_FORM.RU_MESSENGER.RU_NAME' | translate}}</label>
                                        <input pInputText id="messanger_name" type="text" placeholder="{{'OWNER_UPDATE.OWNER_UPDATE_FORM.RU_MESSENGER.RU_NAME_PLACEHOLDER' | translate}}"
                                            formControlName="messanger_name"
                                            [invalid]="ru_messanger.get('messanger_name')?.invalid && ru_messanger.get('messanger_name')?.touched"
                                            class="w-full md:w-110 mb-4"
                                        />

                                        <label for="icon" class="block text-surface-900 dark:text-surface-0 text-xl font-medium mb-2">{{'OWNER_UPDATE.OWNER_UPDATE_FORM.RU_MESSENGER.RU_ICON' | translate}}</label>
                                        <input pInputText id="icon" type="text" placeholder="{{'OWNER_UPDATE.OWNER_UPDATE_FORM.RU_MESSENGER.RU_ICON_PLACEHOLDER' | translate}}"
                                            formControlName="icon"
                                            class="w-full md:w-110 mb-4"
                                            [invalid]="ru_messanger.get('icon')?.invalid && ru_messanger.get('icon')?.touched"
                                        />

                                        <label for="link" class="block text-surface-900 dark:text-surface-0 text-xl font-medium mb-2">{{'OWNER_UPDATE.OWNER_UPDATE_FORM.RU_MESSENGER.RU_LINK' | translate}}</label>
                                        <input pInputText id="link" type="text" placeholder="{{'OWNER_UPDATE.OWNER_UPDATE_FORM.RU_MESSENGER.RU_LINK_PLACEHOLDER' | translate}}"
                                            formControlName="link"
                                            class="w-full md:w-110 mb-4"
                                            [invalid]="ru_messanger.get('link')?.invalid && ru_messanger.get('link')?.touched"
                                        />

                                        <label for="info" class="block text-surface-900 dark:text-surface-0 font-medium text-xl mb-2">{{'OWNER_UPDATE.OWNER_UPDATE_FORM.RU_MESSENGER.RU_INFO' | translate}}</label>
                                        <textarea id="info" placeholder="{{'OWNER_UPDATE.OWNER_UPDATE_FORM.RU_MESSENGER.RU_INFO_PLACEHOLDER' | translate}}" rows="2" pTextarea
                                            formControlName='info'
                                            class="w-full md:w-110 mb-4"
                                            [invalid]="ru_messanger.get('info')?.invalid && ru_messanger.get('info')?.touched">
                                        </textarea>
                                        <div class="flex justify-end">
                                            <button
                                                class="smallBTN layout-topbar-action "
                                                pTooltip="{{layoutService.isEnLanguage()? 'Delete ru_messanger' : 'Удалить Рус_мессенджер'}}" 
                                                tooltipPosition="bottom"
                                                (click)="deleteRuMessanger(index)"
                                            >
                                                <i class="pi pi-times smallIconBTN"></i>
                                            </button>
                                        </div>
                                        <hr>
                                    </div>
                                </div>
                            }

                            <div class="flex justify-end">
                                <button
                                    class="middleBTN layout-topbar-action "
                                    pTooltip="{{layoutService.isEnLanguage()? 'Add ru_messanger' : 'Добавить Рус_мессенджер'}}" 
                                    tooltipPosition="bottom"
                                    (click)="addRuMessanger()"
                                >
                                    <i class="pi pi-plus-circle smallIconBTN"> RU</i>
                                </button>
                            </div>
                        </form>
                        <form id="imageForm">
                            <div class="flex justify-between">
                                <div>
                                    @for(imageName of uploadedFileNames; track imageName) {
                                        <p class="mb-02">{{imageName}}</p>
                                    }
                                </div>
                                <div>
                                    <input id="" type="file" style="display: none;" multiple required
                                        (change)="onFileSelected($event)" #fileUpload>
                                    <div>
                                        <button
                                            type="button"
                                            class="layout-topbar-action"
                                            pTooltip="{{layoutService.isEnLanguage()? 'Add photos' : 'Добавить фото'}}" 
                                            tooltipPosition="bottom"
                                            (click)="fileUpload.click()"
                                            [disabled]="uploadedFiles.length > 0"
                                        >
                                            <i class="pi pi-plus-circle" [ngClass]="{'p-disabled': uploadedFiles.length > 0}"></i>
                                        </button>
                                        <button
                                            type="reset"
                                            class="layout-topbar-action"
                                            pTooltip="{{layoutService.isEnLanguage()? 'Clear photos' : 'Очистить фото'}}" 
                                            tooltipPosition="bottom"
                                            (click)="clearFileSelected()"
                                            [disabled]="uploadedFiles.length === 0"
                                        >
                                            <i class="pi pi pi-times" [ngClass]="{'p-disabled': uploadedFiles.length === 0}"></i>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </form>
                        @if(uploadedFiles.length > 0){<div class="flex flex-col gap-1 mb-4">
                            @for(imageType of imagesOrientations; track imageType.value){<div class="flex items-center">
                                <p-radiobutton [inputId]="imageType.value" name="imageType" [value]="imageType.value" [(ngModel)]="selectedImagesOrientation" />
                                <label [for]="imageType.value" class="ml-2">{{ layoutService.isEnLanguage()? imageType.name : imageType.ru_name }}</label>
                            </div>}
                        </div>
                        <p class="text-sm custom-error">{{'OWNER_UPDATE.SELECTED_IMAGE_TYPE_LABEL' | translate}}</p>}
                        <p>{{'OWNER_UPDATE.OWNER_UPDATE_FORM.IMAGES_FORM.LABEL' | translate}}</p>
                        @if(OwnerSiteImages.length > 0){
                            <div class="flex justify-center flex-wrap">
                                @for(image of OwnerSiteImages; track image.id){
                                    <div class="flex flex-col items-left mb-2">
                                        <div class="flex gap-1 items-center mb-2">
                                            <img [src]="configService.setBackendEndpoint(image.small_thumbnail)" alt="">
                                            <button
                                                class="smallBTN layout-topbar-action "
                                                pTooltip="{{layoutService.isEnLanguage()? 'Delete photo' : 'Удалить фото'}}" 
                                                tooltipPosition="bottom"
                                                (click)="deleteFoto(image.id)"
                                            >
                                                <i class="pi pi pi-times smallIconBTN"></i>
                                            </button>
                                        </div>
                                        <p class="text-sm">{{imageOrientationGetName(image.orientation)}}</p>
                                    </div>
                                }
                            </div>
                        }
                        <div class="flex btn-direction justify-between">
                            <p-button
                                label="{{layoutService.isEnLanguage()? 'Update owner data' : 'Обновить данные владельца'}}"
                                class="btn-mb"
                                type="submit"
                                [disabled]="loadingService.isLoading() || ownerSiteState.isLoading()"
                                (click)="ownerSiteUpdate()"
                            ></p-button>

                            <p-button
                                label="{{layoutService.isEnLanguage()? 'Change password' : 'Изменить пароль'}}"
                                class="btn-mb"
                                styleClass="mb-8"
                                routerLink="/change-password"
                            ></p-button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `
})
export class OwnerUpdate implements OnInit {

    uploadedFiles: File[] = [];
    uploadedFileNames: string[] = [];
    countUploadedFileNames: number = 3
    OwnerSiteImages: ImageInterface[] = []
    imagesForDelete: number[] = []
    selectedImagesOrientation: any = 'horizontal';
    imagesOrientations: any[] = [
        { name: 'Horizontal', ru_name: 'Горизонтальное', value: 'horizontal' },
        { name: 'Vertical', ru_name: 'Вертикальное', value: 'vertical' }
    ]

    private formBuilder = inject(FormBuilder)
    public configService = inject(ConfigService)
    public ownerSiteState = inject(OwnerSiteState)
    private messageService = inject(MessageService)
    public layoutService = inject(LayoutService)
    readonly dispatcher = inject(Dispatcher)
    public loadingService = inject(LoadingService)
    private errorService = inject(ErrorService)

    createMessangerForm(): FormGroup {
        return this.formBuilder.group({
            messanger_name: ['', [Validators.required]],
            icon: ['pi pi-envelope', [Validators.required]],
            link: ['', [Validators.required]],
            info: ['']
        })
    }

    updateOwnerForm!: FormGroup

    constructor() {
        effect(() => {
            if (this.ownerSiteState.successUpdate()) {
                if (this.imagesForDelete.length > 0 || this.uploadedFiles.length > 0) {
                    this.loadSiteImages()
                } else {
                    this.dispatcher.dispatch(loadOwnerSite())
                    setTimeout(() => {
                        this.setOwnerDataToForm()
                    }, 1000)
                }
            }
        })
    }

    ngOnInit(): void {
        this.setOwnerDataToForm()
    }

    ngAfterViewInit(): void {
        setTimeout(() => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        }, 500);
    }

    get user() {
        return this.updateOwnerForm.get('user') as FormGroup
    }

    get messangers() {
        return this.updateOwnerForm.get('messangers') as FormArray
    }

    get ru_messangers() {
        return this.updateOwnerForm.get('ru_messangers') as FormArray
    }

    imageOrientationGetName(orientation?: string): string {
        if (orientation) {
            let orient = this.imagesOrientations.find((orient) => orient.value === orientation)
            return this.layoutService.isEnLanguage() ? orient?.name : orient?.ru_name
        }
        return ''
    }

    private createOwnerForm() {
        this.updateOwnerForm = this.formBuilder.group({
            id: ['', [Validators.required]],
            user: this.formBuilder.group({
                id: ['', [Validators.required]],
                username: [{ value: '', disabled: true }, [Validators.required]],
                email: ['', [Validators.required, Validators.email]],
                phone: ['', [Validators.required]],
                first_name: ['', [Validators.required]],
                last_name: ['', [Validators.required]],
                ru_first_name: ['', [Validators.required]],
                ru_last_name: ['', [Validators.required]],
                role: [{ value: '', disabled: true }, [Validators.required]]
            }),
            messangers: this.formBuilder.array([], Validators.maxLength(MAX_MESSANGERS)),
            ru_messangers: this.formBuilder.array([], Validators.maxLength(MAX_MESSANGERS)),
            label: ['', [Validators.required]],
            ru_label: ['', [Validators.required]]
        })
    }

    private setOwnerDataToForm() {
        this.loadingService.setIsLoadingTrue()
        this.createOwnerForm()
        setTimeout(() => {
            let owner = this.ownerSiteState.owner()
            this.OwnerSiteImages = owner.images
            this.updateOwnerForm.get('id')?.setValue(owner.id)
            this.updateOwnerForm.get('label')?.setValue(owner.label)
            this.updateOwnerForm.get('ru_label')?.setValue(owner.ru_label)
            this.user.get('id')?.setValue(owner.user.id)
            this.user.get('username')?.setValue(owner.user.username)
            this.user.get('email')?.setValue(owner.user.email)
            this.user.get('phone')?.setValue(owner.user.phone)
            this.user.get('first_name')?.setValue(owner.user.first_name)
            this.user.get('last_name')?.setValue(owner.user.last_name)
            this.user.get('ru_first_name')?.setValue(owner.user.ru_first_name)
            this.user.get('ru_last_name')?.setValue(owner.user.ru_last_name)
            this.user.get('role')?.setValue(owner.user.role)
            if (owner.messangers.length > 0) {
                for (let messanger of owner.messangers) {
                    this.messangers.push(this.formBuilder.group({
                        messanger_name: [messanger.messanger_name, [Validators.required]],
                        icon: [messanger.icon, [Validators.required]],
                        link: [messanger.link, [Validators.required]],
                        info: [messanger.info]
                    }))
                }
            }
            if (owner.ru_messangers.length > 0) {
                for (let ru_messanger of owner.ru_messangers) {
                    this.ru_messangers.push(this.formBuilder.group({
                        messanger_name: [ru_messanger.messanger_name, [Validators.required]],
                        icon: [ru_messanger.icon, [Validators.required]],
                        link: [ru_messanger.link, [Validators.required]],
                        info: [ru_messanger.info]
                    }))
                }
            }
            this.loadingService.setIsloadingFalse()
        }, 1000)
    }

    addMessanger() {
        if (this.messangers.length < MAX_MESSANGERS) {
            this.messangers.push(this.createMessangerForm())
        } else {
            this.messageService.add({ severity: 'contrast', summary: 'Rejected', detail: 'Limit is over!' });
        }

    }

    deleteMessanger(index: number) {
        this.messangers.removeAt(index)
    }

    addRuMessanger() {
        if (this.ru_messangers.length < MAX_MESSANGERS) {
            this.ru_messangers.push(this.createMessangerForm())
        } else {
            this.messageService.add({ severity: 'contrast', summary: 'Rejected', detail: 'Limit is over!' });
        }

    }

    deleteRuMessanger(index: number) {
        this.ru_messangers.removeAt(index)
    }

    onFileSelected(event: any) {
        let count = 0
        for (let file in event.target.files) {
            if (typeof event.target.files[file] === 'object') {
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
    }

    deleteFoto(id: number) {
        this.imagesForDelete.push(id)
        this.OwnerSiteImages = this.OwnerSiteImages.filter((image) => {
            return image.id !== id
        })
    }

    ownerSiteUpdate() {
        this.updateOwnerForm.markAllAsTouched()
        if (this.updateOwnerForm.invalid || this.noImagesForUpdate) {
            if (this.layoutService.isEnLanguage()) {
                this.messageService.add({ severity: 'error', summary: 'Error', detail: `Please fill in all required fields` })
            } else {
                this.messageService.add({ severity: 'error', summary: 'Ошибка', detail: `Пожалуйста, заполните все обязательные поля` })
            }
        } else {
            this.dispatcher.dispatch(updateOwnerSite(this.updateOwnerForm.value))
        }
    }

    get noImagesForUpdate(): boolean {
        return (this.OwnerSiteImages.length === 0 && this.uploadedFiles.length === 0)
    }

    private loadSiteImages() {
        this.loadingService.setIsLoadingTrue()
        const formData = new FormData
        formData.append('owner_id', this.updateOwnerForm.value['id'])
        this.imagesForDelete.forEach((item) => {
            formData.append('images_for_delete', String(item))
        })
        for (let file in this.uploadedFiles) {
            if (typeof this.uploadedFiles[file] === 'object') {
                formData.append('images', this.uploadedFiles[file])
                formData.append('orientation', this.selectedImagesOrientation)
            }
        }
        this.layoutService.updateOwnersSiteImages(formData)
            .subscribe(() => {
                this.clearFileSelected()
                this.loadingService.setIsloadingFalse()
                this.dispatcher.dispatch(loadOwnerSite())
                setTimeout(() => {
                    this.setOwnerDataToForm()
                }, 1000)
            })
        this.disabelLoaderIfError()
    }

    private disabelLoaderIfError(): void {
        this.errorService.error$.subscribe(data => {
            if (data) {
                this.loadingService.setIsloadingFalse()
            }
        })

    }

}

