import { Component, inject, input, InputSignal, OnInit, effect, WritableSignal, signal, AfterViewInit, ViewChild } from '@angular/core';
import { ReviewsState } from './store/reviews-state';
import { Dispatcher } from '@ngrx/signals/events';
import { ActivatedRoute } from '@angular/router';
import { loadReviews, loadReviewsNextPage } from './store/reviews-api-events';
import { CommonModule } from '@angular/common';
import { createReview, deleteReview, loadReviewById, updateReview } from './store/review-api-events';
import { GetReviewRequestInterface, ReviewCreateRequestInterface, ReviewCreateUpdateInterface, ReviewInterface, ReviewUpdateRequestInterface } from '@models/review';
import { ReviewState } from './store/review-state';
import { TranslateModule } from '@ngx-translate/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { LayoutService } from '../../../layout/service/layout.service';
import { RatingModule } from 'primeng/rating';
import { AddUpdateReviewsForm } from './add-update-reviews-form/add-update-reviews-form';
import { TooltipModule } from 'primeng/tooltip';
import { AuthService } from '@services/auth.service';
import { AuthUserState } from '@pages/auth/store/user-state';
import { TokenService } from '@services/storages/token.service';
import { ConfirmDialog } from '../dialogs/confirm-dialog/confirm-dialog';
import { Comments } from "../comments/comments";
import { Button } from 'primeng/button';

@Component({
  selector: 'app-reviews',
  imports: [
    CommonModule,
    TranslateModule,
    FormsModule,
    ReactiveFormsModule,
    RatingModule,
    Button,
    AddUpdateReviewsForm,
    TooltipModule,
    ConfirmDialog,
    Comments
],
  templateUrl: './reviews.html',
  styleUrl: './reviews.scss',
})
export class Reviews implements OnInit, AfterViewInit {
  @ViewChild(ConfirmDialog) confirmDialog!: ConfirmDialog
  showCommentsAdditional: WritableSignal<boolean> = signal(false)
  showEditReviewForm: WritableSignal<boolean> = signal(false)
  currentReviewId: WritableSignal<number | null> = signal(null)
  projectId: number | null = null
  inputProjectId: InputSignal<number| null> = input<number | null>(null)
  showTheEnd: boolean = false
  roles = [
      { name: 'All', ru_name: 'Все', code: '' },
      { name: 'Rider', ru_name: 'Райдер', code: 'rider' },
      { name: 'Instructor', ru_name: 'Инструктор', code: 'instructor' }
  ]

  public reviewsState = inject(ReviewsState)
  public reviewState = inject(ReviewState)
  readonly dispatcher = inject(Dispatcher)
  private route = inject(ActivatedRoute)
  public layoutService = inject(LayoutService)
  public authService = inject(AuthService)
  public authUserState = inject(AuthUserState)
  public tokenService = inject(TokenService)

  constructor() {
    this.projectId = this.route.snapshot.paramMap.get('id') ? Number(this.route.snapshot.paramMap.get('id')) : null
    effect(() => {
      if (this.reviewsState.next() === null){
        this.showTheEnd = true
      } else {
        this.showTheEnd = false
      }
      if(this.reviewState.successUpdate()){
        this.loadReviews()
        this.reviewState.reviewUpdated()
        this.showEditReviewForm.set(false)
        this.currentReviewId.set(null)
      }
      if(this.reviewState.successDelete()){
        this.loadReviews()
      }
    })
  }

  ngOnInit(): void {
    if (this.projectId) {
      this.loadReviews()
    } else {
      if(this.reviewsState.reviews()[0]?.project !== this.inputProjectId() || this.reviewsState.reviews().length === 0){
        this.projectId = this.inputProjectId()
        this.loadReviews()
      }
      
    }
  }

  ngAfterViewInit(): void {
    if(this.inputProjectId()){
      setTimeout(() => {
        let obj = document.getElementById('projectReviews')
        if (obj) {
          obj.scrollIntoView({
            behavior: 'smooth',
            block: 'end',
            inline: 'nearest'
          });
        }
      }, 1000) 
    }
  }

  private loadReviews(): void {
    if (this.projectId) {
      this.dispatcher.dispatch(loadReviews({project_id: this.projectId}))
    }
  }

  nextPage(){
    let nextPageUrl = this.reviewsState.next()
    if (nextPageUrl) {
      this.dispatcher.dispatch(loadReviewsNextPage(nextPageUrl))
    } else {
      this.showTheEnd = true
    }
  }

  getUserRolesTranslated(role: string): string {
    const roleObj = this.roles.find(r => r.code === role)
    if (roleObj) {
      return this.layoutService.isEnLanguage() ? roleObj.name : roleObj.ru_name
    } else {
      return role
    }
  }

  showFormEditReview(id: number) {
    this.currentReviewId.set(id)
    this.showEditReviewForm.set(true)
    if(id && this.projectId){
      this.dispatcher.dispatch(loadReviewById({
        review_id: id,
        project_id: this.projectId
      }))
    }
  }

  showDelConfirmDialog(review: ReviewInterface){
    this.confirmDialog.confirmDeleteReview(review)
  }

  deleteReview(review: ReviewInterface) {
    if(this.projectId && review) {
      let params: GetReviewRequestInterface = {
        review_id: review.id,
        project_id: this.projectId
      }
      this.dispatcher.dispatch(deleteReview(params))
    }
  }

  showComments(id: number): void {
    this.showCommentsAdditional.set(id === this.currentReviewId() ? !this.showCommentsAdditional() : true)
    this.currentReviewId.set(id)
  }

  isShowCommentsAdditional(id: number): boolean {
    return id === this.currentReviewId() && this.showCommentsAdditional()
  }

  showCommentsBtnLabel(id: number): string {
    if(this.isShowCommentsAdditional(id)) {
      return this.layoutService.isEnLanguage() ? 'Close comments' : 'Скрыть комментарии'
    } else {
      return this.layoutService.isEnLanguage() ? 'Show comments' : 'Показать комментарии'
    }
  }

  addReview(data: ReviewCreateUpdateInterface){
    if(this.projectId){
      let params: ReviewCreateRequestInterface = {
        params: {
          project_id: this.projectId
        },
        data: data
      }
      this.dispatcher.dispatch(createReview(params))
    }
  }

  editReview(data: ReviewCreateUpdateInterface){
    let currentReviewID = this.currentReviewId()
    if(this.projectId && currentReviewID){
      let params: ReviewUpdateRequestInterface = {
        review_id: currentReviewID,
        params: {
          project_id: this.projectId
        },
        data: data
      }
      this.dispatcher.dispatch(updateReview(params))
    }

  }

  cancelEditReview() {
    this.showEditReviewForm.set(false)
    this.currentReviewId.set(null)
  }
}
