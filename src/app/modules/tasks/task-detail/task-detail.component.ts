import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import {  ReactiveFormsModule } from '@angular/forms';
import { TaskService } from '../../../shared/services/task.service';
import { Task } from '../../../shared/models/task.model';
import { SubtaskListComponent } from '../subtask-list/subtask-list.component';
import { TaskCommentsComponent } from '../task-comments/task-comments.component';

@Component({
  selector: 'app-task-detail',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    ReactiveFormsModule,
    SubtaskListComponent,
    TaskCommentsComponent,
  ],
  template: `
    <div class="task-detail-container" *ngIf="task">
      <div class="task-detail-header">
        <h1>{{ task.title }}</h1>
        <span class="priority-badge" [ngClass]="'priority-' + task.priority">
          {{ task.priority }}
        </span>
        <span class="status-badge" [ngClass]="'status-' + task.status">
          {{ task.status }}
        </span>
      </div>

      <div class="task-detail-content">
        <div class="main-section">
          <div class="section">
            <h2>Description</h2>
            <p>{{ task.description }}</p>
          </div>

          <div class="section">
            <h2>Subtasks</h2>
            <app-subtask-list
              [subtasks]="task.subtasks || []"
              [taskId]="task.taskId"
            ></app-subtask-list>
          </div>

          <div class="section">
            <h2>Time Logs</h2>
            <div class="time-logs">
              <div *ngFor="let log of task.timeLogs" class="time-log-item">
                <span>{{ log.hoursSpent }} hours</span>
                <span>{{ log.description }}</span>
              </div>
            </div>
          </div>

          <div class="section">
            <h2>Comments</h2>
            <app-task-comments [taskId]="task.taskId"></app-task-comments>
          </div>
        </div>

        <aside class="sidebar">
          <div class="sidebar-card">
            <h3>Details</h3>
            <div class="detail-item">
              <span class="label">Due Date</span>
              <span>{{ task.dueDate | date: 'MMM d, yyyy' }}</span>
            </div>
            <div class="detail-item">
              <span class="label">Assignees</span>
              <div class="assignees">
                <span *ngFor="let assignee of task.assignees" class="assignee">
                  {{ assignee.user?.fullName }}
                </span>
              </div>
            </div>
            <div class="detail-item">
              <span class="label">Labels</span>
              <div class="labels">
                <span
                  *ngFor="let label of task.labels"
                  class="label-chip"
                  [style.backgroundColor]="label.color"
                >
                  {{ label.name }}
                </span>
              </div>
            </div>
          </div>

          <div class="sidebar-card">
            <h3>Status</h3>
            <select
              [value]="task.status"
              (change)="updateStatus($event)"
              class="form-select"
            >
              <option value="ToDo">To Do</option>
              <option value="InProgress">In Progress</option>
              <option value="InReview">In Review</option>
              <option value="Done">Done</option>
            </select>
          </div>
        </aside>
      </div>
    </div>
  `,
  styles: [
    `
      .task-detail-container {
        max-width: 1000px;
        margin: 0 auto;
        padding: 20px;
      }

      .task-detail-header {
        display: flex;
        align-items: center;
        gap: 15px;
        margin-bottom: 30px;
      }

      h1 {
        font-size: 28px;
        margin: 0;
        flex: 1;
      }

      .priority-badge,
      .status-badge {
        padding: 6px 12px;
        border-radius: 20px;
        font-size: 12px;
        font-weight: 500;
        text-transform: uppercase;
      }

      .priority-badge {
        color: white;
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

      .status-badge {
        background-color: #e0e0e0;
        color: #333;
      }

      .task-detail-content {
        display: grid;
        grid-template-columns: 1fr 300px;
        gap: 30px;
      }

      .section {
        background: white;
        padding: 20px;
        border-radius: 8px;
        margin-bottom: 20px;
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
      }

      h2 {
        font-size: 18px;
        margin-top: 0;
        margin-bottom: 15px;
      }

      .sidebar {
        display: flex;
        flex-direction: column;
        gap: 20px;
      }

      .sidebar-card {
        background: white;
        padding: 20px;
        border-radius: 8px;
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
      }

      h3 {
        margin-top: 0;
        margin-bottom: 15px;
      }

      .detail-item {
        display: flex;
        flex-direction: column;
        margin-bottom: 15px;
      }

      .label {
        font-size: 12px;
        color: #999;
        text-transform: uppercase;
        margin-bottom: 5px;
      }

      .assignees,
      .labels {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
      }

      .assignee,
      .label-chip {
        display: inline-block;
        padding: 6px 12px;
        background-color: #f5f5f5;
        border-radius: 4px;
        font-size: 12px;
      }

      .form-select {
        width: 100%;
        padding: 8px;
        border: 1px solid #ddd;
        border-radius: 4px;
      }

      @media (max-width: 768px) {
        .task-detail-content {
          grid-template-columns: 1fr;
        }
      }
    `,
  ],
})
export class TaskDetailComponent implements OnInit {
  task: Task | null = null;

  constructor(
    private taskService: TaskService,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.taskService.getTaskById(id).subscribe((task) => {
        this.task = task;
      });
    }
  }

  updateStatus(event: any): void {
    if (this.task) {
      const newStatus = event.target.value;
      this.taskService.updateTaskStatus(this.task.taskId, newStatus).subscribe(
        (updated) => {
          this.task = updated;
        }
      );
    }
  }
}