import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { TaskService } from '../../../shared/services/task.service';
import { Subtask } from '../../../shared/models/task.model';

@Component({
  selector: 'app-subtask-list',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="subtask-list">
      <div *ngFor="let subtask of subtasks" class="subtask-item">
        <input
          type="checkbox"
          [checked]="subtask.isCompleted"
          (change)="toggleSubtask(subtask.subtaskId)"
        />
        <span [class.completed]="subtask.isCompleted">
          {{ subtask.title }}
        </span>
        <button (click)="deleteSubtask(subtask.subtaskId)" class="btn-delete">
          ✕
        </button>
      </div>

      <form [formGroup]="newSubtaskForm" (ngSubmit)="addSubtask()">
        <input
          type="text"
          formControlName="title"
          placeholder="Add new subtask..."
          class="subtask-input"
        />
        <button
          type="submit"
          [disabled]="!newSubtaskForm.valid"
          class="btn-add"
        >
          Add
        </button>
      </form>
    </div>
  `,
  styles: [
    `
      .subtask-list {
        display: flex;
        flex-direction: column;
        gap: 10px;
      }

      .subtask-item {
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 10px;
        background: #f9f9f9;
        border-radius: 4px;
      }

      .subtask-item input[type='checkbox'] {
        cursor: pointer;
      }

      .subtask-item span {
        flex: 1;
      }

      .subtask-item span.completed {
        text-decoration: line-through;
        color: #999;
      }

      .btn-delete {
        background: none;
        border: none;
        color: #999;
        cursor: pointer;
        font-size: 16px;
      }

      .btn-delete:hover {
        color: #f44336;
      }

      form {
        display: flex;
        gap: 10px;
        margin-top: 15px;
      }

      .subtask-input {
        flex: 1;
        padding: 8px;
        border: 1px solid #ddd;
        border-radius: 4px;
        font-size: 14px;
      }

      .btn-add {
        padding: 8px 16px;
        background-color: #2196f3;
        color: white;
        border: none;
        border-radius: 4px;
        cursor: pointer;
      }

      .btn-add:hover:not(:disabled) {
        background-color: #1976d2;
      }

      .btn-add:disabled {
        opacity: 0.5;
        cursor: not-allowed;
      }
    `,
  ],
})
export class SubtaskListComponent implements OnInit {
  @Input() subtasks: Subtask[] = [];
  @Input() taskId!: string;

  newSubtaskForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    private taskService: TaskService
  ) {
    this.newSubtaskForm = this.fb.group({
      title: [''],
    });
  }

  ngOnInit(): void {}

  addSubtask(): void {
    const title = this.newSubtaskForm.get('title')?.value;
    if (title) {
      this.taskService.addSubtask(this.taskId, title).subscribe((subtask) => {
        this.subtasks.push(subtask);
        this.newSubtaskForm.reset();
      });
    }
  }

  toggleSubtask(subtaskId: string): void {
    this.taskService.toggleSubtask(subtaskId).subscribe();
  }

  deleteSubtask(subtaskId: string): void {
    this.taskService.deleteSubtask(subtaskId).subscribe(() => {
      this.subtasks = this.subtasks.filter(
        (s) => s.subtaskId !== subtaskId
      );
    });
  }
}