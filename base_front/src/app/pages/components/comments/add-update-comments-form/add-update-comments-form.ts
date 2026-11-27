import { Component, effect, inject, input, InputSignal, OnDestroy, output } from '@angular/core';
import { CommentCreateUpdateInterface, CommentInterface } from '@models/comment';
import { IftaLabelModule } from 'primeng/iftalabel';
import { ButtonModule } from 'primeng/button';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';
import { TextareaModule } from 'primeng/textarea';
import { CommentState } from '../store/comment-state';
import { LoadingService } from '../../../../layout/service/loading.service';

@Component({
  selector: 'app-add-update-comments-form',
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    IftaLabelModule,
    TranslateModule,
    TextareaModule,
    ButtonModule
  ],
  templateUrl: './add-update-comments-form.html',
  styleUrl: './add-update-comments-form.scss',
})
export class AddUpdateCommentsForm implements OnDestroy {

  onAddComment = output<CommentCreateUpdateInterface>()  
  onEditComment = output<CommentCreateUpdateInterface>()  
  onCancelEditComment = output()  
  isEditComment: InputSignal<boolean> = input<boolean>(false)

  private formBuilder = inject(FormBuilder)
  public commentState = inject(CommentState)
  public loadingService = inject(LoadingService)

  createUpdateCommentForm: FormGroup = this.formBuilder.group({
      text: ['', [Validators.required]]
  })

  constructor() {
    effect(() => {
      if(this.commentState.isLoadedComment() && this.isEditComment()){
        this.setDataToForm(this.commentState.comment())
      }
    })
  }

  saveComment() {
    if(this.createUpdateCommentForm.invalid){
      this.createUpdateCommentForm.markAllAsTouched()
    }else{
      if(this.isEditComment()){
        this.onEditComment.emit(this.createUpdateCommentForm.getRawValue())
      } else {
        this.onAddComment.emit(this.createUpdateCommentForm.getRawValue())
      }
      this.createUpdateCommentForm.reset()
    }
  }

  cancelEditComment(){
    this.onCancelEditComment.emit()
    this.createUpdateCommentForm.reset()
  }

  private setDataToForm(response?: CommentInterface): void {
      if (response) {
          this.createUpdateCommentForm.get('text')?.setValue(response.text)
      }
  }

  ngOnDestroy(): void {
    this.commentState.reset()
  }
}
