import { AfterViewInit, Component, effect, inject, OnDestroy, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { CheckboxModule } from 'primeng/checkbox';
import { InputTextModule } from 'primeng/inputtext';
import { RippleModule } from 'primeng/ripple';
import { TooltipModule } from 'primeng/tooltip';
import { TextareaModule } from 'primeng/textarea';
import { CommonModule } from '@angular/common';
import { CityInterface, ImageInterface, ProjectInterface } from '@models/project';
import { ConfigService } from '@services/config.service';
import { ErrorService } from '@services/error.service';
import { ToggleSwitchModule } from 'primeng/toggleswitch';
import { TranslateModule } from '@ngx-translate/core';
import { InputNumberModule } from 'primeng/inputnumber';
import { LayoutService } from '../../layout/service/layout.service';
import { AuthService } from '@services/auth.service';
import { Dispatcher } from '@ngrx/signals/events';
import { ProjectState } from '@pages/projects/store/project-state';
import { createProject, deleteProject, loadMyProject, loadProjectById, updateProject } from '@pages/projects/store/project-api-events';
import { MessageService } from 'primeng/api';
import { Toast } from "primeng/toast";
import { DialogModule } from "primeng/dialog";
import { SelectModule } from 'primeng/select';
import { loadProjects } from '@pages/projects/store/projects-api-events';
import { ProjectsService } from '@services/projects.service';


const maxSelectedImages: number = 6

@Component({
    selector: 'app-post-create',
    standalone: true,
    imports: [
        ButtonModule,
        CheckboxModule,
        InputTextModule,
        TextareaModule,
        FormsModule,
        ReactiveFormsModule,
        RouterModule,
        RippleModule,
        TooltipModule,
        CommonModule,
        ToggleSwitchModule,
        TranslateModule,
        InputNumberModule,
        Toast,
        DialogModule,
        SelectModule
    ],
    providers: [MessageService],
    styleUrl: './forms-style.scss',
    template: `<div id="pageTop" aria-hidden="true"></div><p-toast style="width: 40vw;" />
        <p-dialog header="{{'PROJECTS.CONFIRM_DELETE_PROJECT_DIALOG_HEADER' | translate}}" [modal]="true" [(visible)]="visible_del_project_dialog" [style]="{ width: '35rem' }">
            <span class="p-text-secondary block mb-8">{{'PROJECTS.CONFIRM_DELETE_PROJECT_DIALOG_INFO' | translate}}</span>
            <div class="flex justify-end gap-2">
                <p-button label="{{'PROJECTS.SUBMIT_DELETE_POST_BTN_LABEL' | translate}}" (click)="deleteProject()" />
            </div>
        </p-dialog>
        <div class="flex items-center justify-center overflow-hidden">
            <div class="flex flex-col items-center justify-center">
                <div style="border-radius: 56px; padding: 0.3rem; background: var(--primary-color)">
                    <div class="w-full bg-surface-0 dark:bg-surface-900 py-5 px-8 xs:px-10 sm:px-20" style="border-radius: 53px">
                        <div class="text-center mb-8" style="justify-items: center;">
                            <img style="margin-bottom: 1rem;" src="sign_up.ico" alt="Logo">
                            <div class="text-surface-900 dark:text-surface-0 text-3xl mb-4" style="font-weight: 700;">{{ (projectId ? 'PROJECTS.PROJECTS_CREATE.UPDATE_LABEL' : 'PROJECTS.PROJECTS_CREATE.LABEL') | translate }}</div>
                            <span class="text-surface-900 dark:text-surface-0 text-3xl">{{ (projectId ? 'PROJECTS.PROJECTS_CREATE.UPDATE_INFO' : 'PROJECTS.PROJECTS_CREATE.INFO') | translate }}</span>
                        </div>

                        <form
                            [formGroup]="createProjectForm"
                        >
                            <label for="title" class="block text-surface-900 dark:text-surface-0 text-xl font-medium mb-2">{{ 'PROJECTS.PROJECTS_CREATE.FORM.TITLE_LABEL' | translate }}</label>
                            <input pInputText id="title" type="text" placeholder="{{ 'PROJECTS.PROJECTS_CREATE.FORM.TITLE_PLACEHOLDER' | translate }}" formControlName="title" class="w-full mb-8"
                                [invalid]="createProjectForm.get('title')?.invalid && createProjectForm.get('title')?.touched"
                            />

                            <label for="bio" class="block text-surface-900 dark:text-surface-0 font-medium text-xl mb-2">{{ 'PROJECTS.PROJECTS_CREATE.FORM.BIO_LABEL' | translate }}</label>
                            <textarea id="bio" placeholder="{{ 'PROJECTS.PROJECTS_CREATE.FORM.BIO_PLACEHOLDER' | translate }}" rows="5" pTextarea formControlName='bio' class="mb-4 w-full"
                                [invalid]="createProjectForm.get('bio')?.invalid && createProjectForm.get('bio')?.touched"
                            ></textarea>

                            @if(authService.isInstructor()){<label for="instructor_category" class="block text-surface-900 dark:text-surface-0 text-xl font-medium mb-2">{{ 'PROJECTS.PROJECTS_CREATE.FORM.INSTRUCTOR_CATEGORY_LABEL' | translate }}</label>
                            <input pInputText id="instructor_category" type="text" placeholder="{{ 'PROJECTS.PROJECTS_CREATE.FORM.INSTRUCTOR_CATEGORY_PLACEHOLDER' | translate }}" formControlName="instructor_category" class="w-full mb-8"
                                [invalid]="createProjectForm.get('instructor_category')?.invalid && createProjectForm.get('instructor_category')?.touched"
                            />}

                            <label for="riding_type" class="block text-surface-900 dark:text-surface-0 text-xl font-medium mb-2">{{'PROJECTS.PROJECTS_CREATE.FORM.RIDING_TYPE_LABEL' | translate}}</label>
                            <p-select [options]="riding_types" id="riding_type" type="text" placeholder="{{'PROJECTS.PROJECTS_CREATE.FORM.RIDING_TYPE_PLACEHOLDER' | translate}}" class="w-full mb-8"
                                formControlName="riding_type"
                                [optionLabel]="layoutService.isEnLanguage() ? 'name' : 'ru_name'"
                                optionValue="code"
                                panelStyleClass="custom-select-panel"
                                [invalid]="createProjectForm.get('riding_type')?.invalid && createProjectForm.get('riding_type')?.touched"
                            />

                            <label for="region" class="block text-surface-900 dark:text-surface-0 text-xl font-medium mb-2">{{ 'PROJECTS.PROJECTS_CREATE.FORM.REGION_LABEL' | translate }}</label>
                            <p-select [options]="regions" id="region" type="text" placeholder="{{'PROJECTS.PROJECTS_CREATE.FORM.REGION_PLACEHOLDER' | translate}}" class="w-full mb-8"
                                formControlName="region"
                                optionLabel="name"
                                optionValue="name"
                                [filter]="true"
                                filterBy="name"
                                [showClear]="true"
                                panelStyleClass="custom-select-panel"
                                [invalid]="createProjectForm.get('region')?.invalid && createProjectForm.get('region')?.touched"
                            />

                            <label for="experience" class="block text-surface-900 dark:text-surface-0 text-xl font-medium mb-2">{{ 'PROJECTS.PROJECTS_CREATE.FORM.EXPERIENCE_LABEL' | translate }}</label>
                            <p-inputnumber inputId="integeronly" 
                                id="experience" placeholder="{{ 'PROJECTS.PROJECTS_CREATE.FORM.EXPERIENCE_PLACEHOLDER' | translate }}" formControlName="experience" class="w-full mb-8"
                            />

                            <label for="description" class="block text-surface-900 dark:text-surface-0 font-medium text-xl mb-2">{{ 'PROJECTS.PROJECTS_CREATE.FORM.DESCRIPTION_LABEL' | translate }}</label>
                            <textarea id="description" placeholder="{{ 'PROJECTS.PROJECTS_CREATE.FORM.DESCRIPTION_PLACEHOLDER' | translate }}" rows="5" pTextarea formControlName='description' class="mb-4 w-full"
                                [invalid]="createProjectForm.get('description')?.invalid && createProjectForm.get('description')?.touched"
                            ></textarea>

                            <label for="show_contacts" class="block text-surface-900 dark:text-surface-0 font-medium text-xl mb-2">{{ 'PROJECTS.PROJECTS_CREATE.FORM.SHOW_CONTACTS_LABEL' | translate }}</label>
                            <p-toggleswitch id="show_contacts" formControlName='show_contacts'/>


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
                                            pTooltip="{{layoutService.isEnLanguage()? 'Add fotos' : 'Добавить фото'}}"
                                            tooltipPosition="bottom"
                                            (click)="fileUpload.click()"
                                            [disabled]="uploadedFiles.length > 0"
                                        >
                                            <i class="pi pi-plus-circle" [ngClass]="{'p-disabled': uploadedFiles.length > 0}"></i>
                                        </button>
                                        <button
                                            type="reset"
                                            class="layout-topbar-action"
                                            pTooltip="{{layoutService.isEnLanguage()? 'Clear fotos' : 'Очистить фото'}}"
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
                        @if(projectIdImages.length > 0){
                            <h4>{{'PROJECTS.PROJECTS_CREATE.PROJECT_IMAGES_LABEL' | translate}}</h4>
                            <div class="flex justify-center flex-wrap">
                                @for(image of projectIdImages; track image.id){
                                        <div class="flex gap-1 items-center mb-2">
                                            <img [src]="configService.setBackendEndpoint(image.small_thumbnail)" alt="">
                                            <button
                                                class="smallBTN layout-topbar-action "
                                                pTooltip="Delete foto" 
                                                tooltipPosition="bottom"
                                                (click)="deleteFoto(image.id)"
                                            >
                                                <i class="pi pi pi-times smallIconBTN"></i>
                                            </button>
                                        </div>
                                }
                            </div>
                        }
                        <div class="flex btn-direction justify-between items-center">
                            <p-button
                                label="{{createUpdateBtnTitile}}"
                                class="btn-mb"
                                type="submit"
                                (click)="createUpdateProject(projectId)"
                            ></p-button>
                            @if(projectId){<button
                                    class="layout-topbar-action"
                                    pTooltip="{{layoutService.isEnLanguage() ? 'Delete Post' : 'Удалить пост'}}" 
                                    tooltipPosition="top"
                                    (click)="showConfirmDeleteDialog()"
                                >
                                    <i class="pi pi pi-times"></i>
                                </button>}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `
})
export class ProjectCreate implements OnInit, AfterViewInit, OnDestroy {
    uploadedFiles: File[] = [];
    uploadedFileNames: string[] = [];
    countUploadedFileNames: number = 3
    lockCreateBTN: boolean = false
    projectId: number | null = null
    projectIdImages: ImageInterface[] = []
    imagesForDelete: number[] = []
    visible_del_project_dialog: boolean = false
    riding_types = [
        { name: 'Snowboarder', ru_name: 'Сноубордист', code: 'snowboarder' },
        { name: 'Skier', ru_name: 'Лыжник', code: 'skier' },
        { name: 'Both', ru_name: 'Оба варианта', code: 'both' }
    ]
    regions: CityInterface[] = []

    private formBuilder = inject(FormBuilder)
    private router = inject(Router)
    private route = inject(ActivatedRoute)
    private errorService = inject(ErrorService)
    public configService = inject(ConfigService)
    public layoutService = inject(LayoutService)
    public authService = inject(AuthService)
    public projectState = inject(ProjectState)
    readonly dispatcher = inject(Dispatcher)
    private messageService = inject(MessageService)
    private projectsService = inject(ProjectsService)

    createProjectForm: FormGroup = this.formBuilder.group({
        title: ['', [Validators.required]],
        description: [''],
        bio: ['', [Validators.required]],
        instructor_category: [''],
        experience: [''],
        region: ['', [Validators.required]],
        riding_type: ['', [Validators.required]],
        show_contacts: [false, [Validators.required]],
    })

    constructor() {
        effect(() => {
            if (this.projectState.projectLoaded()) {
                const project = this.projectState.project();
                if (project.id !== 0) {
                    this.setDataToForm(project)
                    this.projectId = project.id
                    this.projectState.setFalseProjectLoaded()
                } else {
                    this.projectState.reset()
                }
            }
            if (this.projectState.successDelete()) {
                this.projectState.reset()
                this.dispatcher.dispatch(loadProjects({}))
                this.router.navigate(['/posts']).then(r => r)
            }
            if (this.projectState.successUpdate()) {
                this.dispatcher.dispatch(loadProjects({}))
                this.router.navigate(['/posts']).then(r => r)
            }
        })
        if (this.route.snapshot.paramMap.get('id')) {
            this.projectId = Number(this.route.snapshot.paramMap.get('id'))
            this.dispatcher.dispatch(loadProjectById(this.projectId))
        } else {
            this.dispatcher.dispatch(loadMyProject())
        }
    }

    ngOnInit(): void {
        this.projectsService.getCityes().subscribe((data) => {
            this.regions = data
        })
    }

    ngAfterViewInit(): void {
    setTimeout(() => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    }, 500);
}

    ngOnDestroy(): void {
        this.projectState.reset()
    }

    private setDataToForm(response?: ProjectInterface): void {
        if (response) {
            this.createProjectForm.get('title')?.setValue(response.title)
            this.createProjectForm.get('description')?.setValue(response.description)
            this.createProjectForm.get('show_contacts')?.setValue(response.show_contacts)
            this.createProjectForm.get('bio')?.setValue(response.bio)
            this.createProjectForm.get('instructor_category')?.setValue(response.instructor_category)
            this.createProjectForm.get('experience')?.setValue(response.experience)
            this.createProjectForm.get('riding_type')?.setValue(response.riding_type)
            this.createProjectForm.get('region')?.setValue(response.region)
            this.projectIdImages = response.images
        }
    }

    onFileSelected(event: any) {
        let count = 0
        if (event.target.files.length + this.projectIdImages.length > maxSelectedImages) {
            if (this.layoutService.isEnLanguage()) {
                this.messageService.add({ severity: 'contrast', summary: 'Error', detail: `You can select no more than ${maxSelectedImages} images.` })
            } else {
                this.messageService.add({ severity: 'contrast', summary: 'Ошибка', detail: `Вы можете выбрать не более ${maxSelectedImages} фото.` })
            }
            event.target.value = '';
            return;
        } else {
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
    }

    clearFileSelected() {
        this.uploadedFileNames = []
        this.uploadedFiles = []
    }

    deleteFoto(id: number) {
        this.imagesForDelete.push(id)
        this.projectIdImages = this.projectIdImages.filter((image) => {
            return image.id !== id
        })
    }

    createUpdateProject(projectId: number | null) {
        this.createProjectForm.markAllAsTouched()
        if (this.createProjectForm.invalid) {
            if (this.layoutService.isEnLanguage()) {
                this.messageService.add({ severity: 'error', summary: 'Error', detail: `Please fill in all required fields` })
            } else {
                this.messageService.add({ severity: 'error', summary: 'Ошибка', detail: `Пожалуйста, заполните все обязательные поля` })
            }
        } else {
            this.lockCreateBTN = true
            const formData = new FormData
            formData.append('title', this.createProjectForm.value['title'])
            formData.append('description', this.createProjectForm.value['description'])
            formData.append('show_contacts', this.createProjectForm.value['show_contacts'])
            formData.append('bio', this.createProjectForm.value['bio'])
            formData.append('instructor_category', this.createProjectForm.value['instructor_category'])
            formData.append('experience', this.createProjectForm.value['experience'])
            formData.append('riding_type', this.createProjectForm.value['riding_type'])
            formData.append('region', this.createProjectForm.value['region'])
            if (this.projectId) {
                this.imagesForDelete.forEach((item) => {
                    formData.append('images_for_delete', String(item))
                })
            }

            for (let file in this.uploadedFiles) {
                if (typeof this.uploadedFiles[file] === 'object') {
                    formData.append('images', this.uploadedFiles[file])
                }
            }
            if (projectId) {
                let params = {
                    id: projectId,
                    data: formData
                }
                this.dispatcher.dispatch(updateProject(params))
            } else {
                this.dispatcher.dispatch(createProject(formData))
            }
            this.enableSubmitBtnIfError()
        }
    }

    showConfirmDeleteDialog(): void {
        this.visible_del_project_dialog = true
    }

    deleteProject(): void {
        if (this.projectId) {
            this.dispatcher.dispatch(deleteProject(this.projectId))
            this.visible_del_project_dialog = false
        }
    }

    get noImagesForUpdate(): boolean {
        return (this.projectIdImages.length === 0 && this.uploadedFiles.length === 0)
    }

    private enableSubmitBtnIfError(): void {
        this.errorService.error$.subscribe(data => {
            if (data) {
                this.lockCreateBTN = false
            }
        })

    }

    get createUpdateBtnTitile(): string {
        if (this.projectId) {
            return this.layoutService.isEnLanguage() ? 'Save changes' : 'Сохранить изменения'
        } else {
            return this.layoutService.isEnLanguage() ? 'Create post' : 'Создать пост'
        }
    }
}

