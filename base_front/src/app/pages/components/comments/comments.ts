import { Component, effect, inject, input, InputSignal, OnInit, signal, ViewChild, WritableSignal } from '@angular/core';
import { Dispatcher } from '@ngrx/signals/events';
import { loadComments, loadCommentsNextPage } from './store/comments-api-events';
import { CommentCreateRequestInterface, CommentCreateUpdateInterface, CommentInterface, CommentUpdateRequestInterface, GetCommentRequestInterface, GetCommentsRequestInterface } from '@models/comment';
import { CommentsState } from './store/comments-state';
import { CommentState } from './store/comment-state';
import { CommonModule } from '@angular/common';
import { createComment, deleteComment, loadCommentById, updateComment } from './store/comment-api-events';
import { TranslateModule } from '@ngx-translate/core';
import { AddUpdateCommentsForm } from './add-update-comments-form/add-update-comments-form';
import { LayoutService } from '../../../layout/service/layout.service';
import { TooltipModule } from 'primeng/tooltip';
import { AuthService } from '@services/auth.service';
import { TokenService } from '@services/storages/token.service';
import { ConfirmDialog } from '../dialogs/confirm-dialog/confirm-dialog';
import { Button } from "primeng/button";

@Component({
  selector: 'app-comments',
  imports: [
    CommonModule,
    TranslateModule,
    AddUpdateCommentsForm,
    TooltipModule,
    ConfirmDialog,
    Button
],
  templateUrl: './comments.html',
  styleUrl: './comments.scss',
})
export class Comments implements OnInit {
  @ViewChild(ConfirmDialog) confirmDialog!: ConfirmDialog
  inputProjectId: InputSignal<number| null> = input<number | null>(null)
  inputReviewId: InputSignal<number| null> = input<number | null>(null)
  projectId: number | null = null
  reviewId: number | null = null
  showEditCommentForm: WritableSignal<boolean> = signal(false)
  currentCommentId: WritableSignal<number | null> = signal(null)
  showTheEnd: boolean = false
  roles = [
      { name: 'All', ru_name: 'Все', code: '' },
      { name: 'Rider', ru_name: 'Райдер', code: 'rider' },
      { name: 'Instructor', ru_name: 'Инструктор', code: 'instructor' }
  ]

  readonly dispatcher = inject(Dispatcher)
  public commentsState = inject(CommentsState)
  public commentState = inject(CommentState)
  public layoutService = inject(LayoutService)
  public authService = inject(AuthService)
  public tokenService = inject(TokenService)

  constructor() {
    effect(() => {
      if (this.commentsState.next() === null){
        this.showTheEnd = true
      } else {
        this.showTheEnd = false
      }
      if(this.commentState.successUpdate()){
        this.loadComments()
        this.commentState.commentUpdated()
        this.showEditCommentForm.set(false)
        this.currentCommentId.set(null)
      }
      if(this.commentState.successDelete()){
        this.loadComments()
      }
    })
  }

  ngOnInit(): void {
    if (this.inputProjectId() && this.inputReviewId()) {
      this.projectId = this.inputProjectId()
      this.reviewId = this.inputReviewId()
      this.loadComments()
    }
  }

  private loadComments(): void {
    if (this.projectId && this.reviewId) {
      let params: GetCommentsRequestInterface = {
        review_id: this.reviewId,
        project_id: this.projectId
      }
      this.dispatcher.dispatch(loadComments(params))
      }
  }

  addComment(data: CommentCreateUpdateInterface){
    if(this.projectId && this.reviewId){
      let params: CommentCreateRequestInterface = {
        params: {
          project_id: this.projectId,
          review_id: this.reviewId
        },
        data: data
      }
      this.dispatcher.dispatch(createComment(params))
    }
  }

  editComment(data: CommentCreateUpdateInterface){
    let currentCommentID = this.currentCommentId()
    if(this.projectId && this.reviewId && currentCommentID){
      let params: CommentUpdateRequestInterface = {
        comment_id: currentCommentID,
        params: {
          project_id: this.projectId,
          review_id: this.reviewId
        },
        data: data
      }
      this.dispatcher.dispatch(updateComment(params))
    }

  }

  cancelEditComment() {
    this.showEditCommentForm.set(false)
    this.currentCommentId.set(null)
  }

  showFormEditComment(id: number) {
      this.currentCommentId.set(id)
      this.showEditCommentForm.set(true)
      if(id && this.projectId && this.reviewId){
        let params: GetCommentRequestInterface = {
          review_id: this.reviewId,
          project_id: this.projectId,
          comment_id: id
        }
        this.dispatcher.dispatch(loadCommentById(params))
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

  showDelConfirmDialog(comment: CommentInterface){
    this.confirmDialog.confirmDeleteComment(comment)
  }

  deleteComment(comment: CommentInterface) {
      if(this.projectId && this.reviewId && comment) {
        let params: GetCommentRequestInterface = {
          review_id: this.reviewId,
          project_id: this.projectId,
          comment_id: comment.id
        }
        this.dispatcher.dispatch(deleteComment(params))
      }
    }

  nextPage(){
    let nextPageUrl = this.commentsState.next()
    if (nextPageUrl) {
      this.dispatcher.dispatch(loadCommentsNextPage(nextPageUrl))
    } else {
      this.showTheEnd = true
    }
  }
}
