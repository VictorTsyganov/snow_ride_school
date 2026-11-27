import { CommonModule } from '@angular/common';
import { Component, inject, input, InputSignal, OnDestroy, output, effect } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';
import { IftaLabelModule } from 'primeng/iftalabel';
import { RatingModule } from 'primeng/rating';
import { TextareaModule } from 'primeng/textarea';
import { Button } from "primeng/button";
import { ReviewState } from '../store/review-state';
import { ReviewCreateUpdateInterface, ReviewInterface } from '@models/review';
import { LoadingService } from '../../../../layout/service/loading.service';

@Component({
  selector: 'app-add-update-reviews-form',
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    IftaLabelModule,
    TranslateModule,
    RatingModule,
    TextareaModule,
    Button
],
  templateUrl: './add-update-reviews-form.html',
  styleUrl: './add-update-reviews-form.scss',
})
export class AddUpdateReviewsForm implements OnDestroy {

  onAddReview = output<ReviewCreateUpdateInterface>()  
  onEditReview = output<ReviewCreateUpdateInterface>()  
  onCancelEditReview = output()  
  isEditReview: InputSignal<boolean> = input<boolean>(false)

  private formBuilder = inject(FormBuilder)
  public reviewState = inject(ReviewState)
  public loadingService = inject(LoadingService)

  createUpdateReviewForm: FormGroup = this.formBuilder.group({
      text: ['', [Validators.required]],
      score: ['', [Validators.required]],
  })

  constructor() {
    effect(() => {
      if(this.reviewState.isLoadedReview() && this.isEditReview()){
        this.setDataToForm(this.reviewState.review())
      }
    })
  }

  saveReview() {
    if(this.createUpdateReviewForm.invalid){
      this.createUpdateReviewForm.markAllAsTouched()
    }else{
      if(this.isEditReview()){
        this.onEditReview.emit(this.createUpdateReviewForm.getRawValue())
      } else {
        this.onAddReview.emit(this.createUpdateReviewForm.getRawValue())
      }
      this.createUpdateReviewForm.reset()
    }
  }

  cancelEditReview(){
    this.onCancelEditReview.emit()
    this.createUpdateReviewForm.reset()
  }

  private setDataToForm(response?: ReviewInterface): void {
      if (response) {
          this.createUpdateReviewForm.get('text')?.setValue(response.text)
          this.createUpdateReviewForm.get('score')?.setValue(response.score === 0? '' : response.score)
      }
  }

  ngOnDestroy(): void {
    this.reviewState.reset()
  }
}
