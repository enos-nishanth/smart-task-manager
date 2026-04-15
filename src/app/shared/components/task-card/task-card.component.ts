import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Task } from '../../models/task.model';

@Component({
  selector: 'app-task-card',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="task-card" [routerLink]="['/tasks', task.taskId]">
      <div class="task-header">
        <h3>{{ task.title }}</h3>
        <span class="priority-badge" [ngClass]="'priority-' + task.priority">
          {{ task.priority }}
        </span>
      </div>

      <p class="task-description">{{ task.description }}</p>

      <div class="task-footer">
        <span class="due-date">
          📅 {{ task.dueDate | date: 'MMM d' }}
        </span>
        <span class="status-badge" [ngClass]="'status-' + task.status">
          {{ task.status }}
        </span>
      </div>

      <div class="task-labels" *ngIf="task.labels && task.labels.length > 0">
        <span
          *ngFor="let label of task.labels"
          class="label-chip"
          [style.backgroundColor]="label.color"
        >
          {{ label.name }}
        </span>
      </div>
    </div>
  `,
  styles: [
    `
      .task-card {
        background: white;
        border: 1px solid #e0e0e0;
        border-radius: 8px;
        padding: 16px;
        cursor: pointer;
        transition: all 0.3s;
        text-decoration: none;
        color: inherit;
        display: block;
      }

      .task-card:hover {
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        transform: translateY(-2px);
      }

      .task-header {
        display: flex;
        justify-content: space-between;
        align-items: start;
        margin-bottom: 10px;
      }

      h3 {
        margin: 0;
        font-size: 16px;
        flex: 1;
      }

      .priority-badge {
        padding: 4px 8px;
        border-radius: 4px;
        font-size: 11px;
        font-weight: 500;
        color: white;
        text-transform: uppercase;
        white-space: nowrap;
        margin-left: 8px;
      }

      .priority-Critical {
        background-color: #f44336;
      }

      .priority-High {
        background-color: #ff9800;
      }

      .priority-Medium {
        background-color: #2196f3;
      }

      .priority-Low {
        background-color: #4caf50;
      }

      .task-description {
        font-size: 14px;
        color: #666;
        margin: 10px 0;
        line-height: 1.4;
      }

      .task-footer {
        display: flex;
        gap: 10px;
        font-size: 12px;
        margin-top: 10px;
      }

      .due-date {
        color: #999;
      }

      .status-badge {
        padding: 2px 8px;
        border-radius: 3px;
        background-color: #f5f5f5;
        color: #666;
      }

      .task-labels {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
        margin-top: 10px;
      }

      .label-chip {
        display: inline-block;
        padding: 4px 8px;
        border-radius: 3px;
        font-size: 11px;
        color: white;
      }
    `,
  ],
})
export class TaskCardComponent {
  @Input() task!: Task;
  @Output() taskClick = new EventEmitter<Task>();
}