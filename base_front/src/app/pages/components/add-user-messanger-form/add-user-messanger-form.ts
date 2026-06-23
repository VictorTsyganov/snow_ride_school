import { CommonModule } from '@angular/common';
import { Component, EventEmitter, inject, output } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { MessageService } from 'primeng/api';
import { InputTextModule } from 'primeng/inputtext';
import { Toast } from 'primeng/toast';
import { TooltipModule } from 'primeng/tooltip';
import { LayoutService } from '../../../layout/service/layout.service';
import { SelectChangeEvent, SelectModule } from 'primeng/select';
import { IUserSelectMessanger } from '@models/auth';
import { TranslateModule } from '@ngx-translate/core';

const MAX_MESSANGERS = 5;
const en_meta_forbidden: string = '*  Meta is recognized as an extremist organization in  Russia!';
const ru_meta_forbidden: string = '*  Meta признана экстремистской организацией на территории РФ!';
const en_tg_forbidden: string = '*  Telegram is forbidden on the territory of the Russia!';
const ru_tg_forbidden: string = '*  Telegram запрещен на территории РФ!';

@Component({
  selector: 'app-add-user-messanger-form',
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    Toast,
    InputTextModule,
    TooltipModule,
    SelectModule,
    TranslateModule
  ],
  providers: [MessageService],
  templateUrl: './add-user-messanger-form.html',
  styleUrl: './add-user-messanger-form.scss',
})
export class AddUserMessangerForm {
  onUserMessangersDataForm = output<any>();
  select_messangers: IUserSelectMessanger[] = [
    { messanger_name: 'Telegram', ru_name: 'Телеграм', icon: 'pi pi-telegram', info: en_tg_forbidden, ru_info: ru_tg_forbidden },
    { messanger_name: 'WhatsApp', ru_name: 'Вотсап', icon: 'pi pi-whatsapp', info: en_meta_forbidden, ru_info: ru_meta_forbidden },
    { messanger_name: 'Instagram', ru_name: 'Инстаграм', icon: 'pi pi-instagram', info: en_meta_forbidden, ru_info: ru_meta_forbidden },
    { messanger_name: 'Custom', ru_name: 'Пользовательский', icon: 'pi pi-envelope', info: '', ru_info: '' },

  ]

  private formBuilder = inject(FormBuilder)
  private messageService = inject(MessageService)
  public layoutService = inject(LayoutService)

  createUserMessangerForm(): FormGroup {
    return this.formBuilder.group({
      messanger_name: ['', [Validators.required]],
      icon: ['', [Validators.required]],
      link: ['', [Validators.required]],
      info: [''],
      ru_info: ['']
    })
  }

  userMessangersForm: FormGroup = this.formBuilder.group({
    messangers: this.formBuilder.array([], Validators.maxLength(MAX_MESSANGERS))
  })

  get messangers() {
    return this.userMessangersForm.get('messangers') as FormArray
  }

  public getMessanger(index: number): FormGroup {
    return this.messangers.at(index) as FormGroup
  }

  addMessanger() {
    if (this.messangers.length < MAX_MESSANGERS) {
      this.messangers.push(this.createUserMessangerForm())
    } else {
      if (this.layoutService.isEnLanguage()) {
          this.messageService.add({ severity: 'contrast', summary: 'Rejected', detail: 'Limit messengers is over!' })
      } else {
          this.messageService.add({ severity: 'contrast', summary: 'Отклонено', detail: `Лимит добавления мессенджеров превышен` })
      }
    }

  }

  deleteMessanger(index: number) {
    this.messangers.removeAt(index)
  }

  setSelectedMessangerDataToCreateMessangerForm(index: number, $event: SelectChangeEvent): void {
    this.getMessanger(index).patchValue({
      icon: this.select_messangers.find(m => m.messanger_name === $event.value)?.icon,
      info: this.select_messangers.find(m => m.messanger_name === $event.value)?.info,
      ru_info: this.select_messangers.find(m => m.messanger_name === $event.value)?.ru_info
    })
  }

  getFormData() {
    this.messangers.markAllAsTouched()
    if(this.userMessangersForm.valid) {
      this.onUserMessangersDataForm.emit(this.userMessangersForm.value)
    }
   }

}
