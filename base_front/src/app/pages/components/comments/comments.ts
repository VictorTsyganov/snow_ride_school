import { Component, inject } from '@angular/core';
import { Dispatcher } from '@ngrx/signals/events';
import { loadComments, loadCommentsNextPage } from './store/comments-api-events';
import { GetCommentRequestInterface, GetCommentsRequestInterface } from '@models/comment';
import { CommentsState } from './store/comments-state';
import { CommentState } from './store/comment-state';
import { CommonModule } from '@angular/common';
import { loadCommentById } from './store/comment-api-events';

@Component({
  selector: 'app-comments',
  imports: [
    CommonModule
  ],
  templateUrl: './comments.html',
  styleUrl: './comments.scss',
})
export class Comments {

  showTheEnd: boolean = false

  readonly dispatcher = inject(Dispatcher)
  public commentsState = inject(CommentsState)
  public commentState = inject(CommentState)

  constructor() {
    let params: GetCommentsRequestInterface = {
      review_id: 1,
      project_id: 9
    }
    this.dispatcher.dispatch(loadComments(params))
  }

  onBTNclick(){
    let nextPageUrl = this.commentsState.next()
    if (nextPageUrl) {
      this.dispatcher.dispatch(loadCommentsNextPage(nextPageUrl))
    } else {
      this.showTheEnd = true
    }
  }

  onBTNclickGetComments(id: number){
    let params: GetCommentRequestInterface = {
      review_id: 1,
      project_id: 9,
      comment_id: id
    }
    this.dispatcher.dispatch(loadCommentById(params))
  }
}
