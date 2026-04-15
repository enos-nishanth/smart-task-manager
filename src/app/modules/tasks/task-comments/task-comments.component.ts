import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { TaskService } from '../../../shared/services/task.service';

@Component({
  selector: 'app-task-comments',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="comments-section">
      <div class="comments-list">
        <div *ngFor="let comment of comments" class="comment">
          <div class="comment-header">
            <strong>{{ comment.user?.fullName }}</strong>
            <span class="comment-time">{{ comment.postedAt | date: 'short' }}</span>
          </div>
          <p class="comment-text">{{ comment.commentText }}</p>
        </div>
      </div>

      <form [formGroup]="commentForm" (ngSubmit)="postComment()">
        <textarea
          formControlName="text"
          placeholder="Add a comment..."
          class="comment-textarea"
          rows="3"
        ></textarea>
        <button type="submit" [disabled]="!commentForm.valid" class="btn-post">
          Post Comment
        </button>
      </form>
    </div>
  `,
  styles: [
    `
      .comments-section {
        display: flex;
        flex-direction: column;
        gap: 20px;
      }

      .comments-list {
        display: flex;
        flex-direction: column;
        gap: 15px;
        max-height: 400px;
        overflow-y: auto;
      }

      .comment {
        padding: 12px;
        background: #f9f9f9;
        border-left: 3px solid #2196f3;
        border-radius: 4px;
      }

      .comment-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 8px;
      }

      .comment-time {
        font-size: 12px;
        color: #999;
      }

      .comment-text {
        margin: 0;
        line-height: 1.5;
      }

      form {
        display: flex;
        flex-direction: column;
        gap: 10px;
      }

      .comment-textarea {
        padding: 10px;
        border: 1px solid #ddd;
        border-radius: 4px;
        font-size: 14px;
        resize: vertical;
      }

      .btn-post {
        padding: 10px;
        background-color: #2196f3;
        color: white;
        border: none;
        border-radius: 4px;
        cursor: pointer;
        font-weight: 500;
      }

      .btn-post:hover:not(:disabled) {
        background-color: #1976d2;
      }

      .btn-post:disabled {
        opacity: 0.5;
        cursor: not-allowed;
      }
    `,
  ],
})
export class TaskCommentsComponent implements OnInit {
  @Input() taskId!: string;

  comments: any[] = [];
  commentForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    private taskService: TaskService
  ) {
    this.commentForm = this.fb.group({
      text: [''],
    });
  }

  ngOnInit(): void {
    this.loadComments();
  }

  private loadComments(): void {
    this.taskService.getComments(this.taskId).subscribe((comments) => {
      this.comments = comments;
    });
  }

  postComment(): void {
    const text = this.commentForm.get('text')?.value;
    if (text) {
      this.taskService.addComment(this.taskId, text).subscribe((comment) => {
        this.comments.push(comment);
        this.commentForm.reset();
      });
    }
  }
}