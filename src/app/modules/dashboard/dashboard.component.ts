import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { forkJoin, from } from 'rxjs';
import { TaskService } from '../../shared/services/task.service';
import { Task } from '../../shared/models/task.model';
import { TaskCardComponent } from '../../shared/components/task-card/task-card.component';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, TaskCardComponent],
  template: `
    <div class="dashboard-container">
      <h1>Dashboard</h1>

      <div class="dashboard-grid">
        <!-- Today's Tasks -->
        <div class="dashboard-card">
          <h2>Today's Tasks</h2>
          <div class="task-list">
            <app-task-card
              *ngFor="let task of todayTasks"
              [task]="task"
              (taskClick)="onTaskClick($event)"
            ></app-task-card>
            <p *ngIf="todayTasks.length === 0" class="empty-state">
              No tasks due today
            </p>
          </div>
        </div>

        <!-- Overdue Tasks -->
        <div class="dashboard-card">
          <h2>Overdue Tasks</h2>
          <div class="task-list">
            <app-task-card
              *ngFor="let task of overdueTasks"
              [task]="task"
              (taskClick)="onTaskClick($event)"
            ></app-task-card>
            <p *ngIf="overdueTasks.length === 0" class="empty-state">
              No overdue tasks
            </p>
          </div>
        </div>

        <!-- Task Summary -->
        <div class="dashboard-card summary-card">
          <h2>Task Summary</h2>
          <div class="summary-content">
            <div class="summary-item">
              <span class="summary-label">To Do</span>
              <span class="summary-value">{{ taskSummary?.todo || 0 }}</span>
            </div>
            <div class="summary-item">
              <span class="summary-label">In Progress</span>
              <span class="summary-value">{{
                taskSummary?.inProgress || 0
              }}</span>
            </div>
            <div class="summary-item">
              <span class="summary-label">In Review</span>
              <span class="summary-value">{{ taskSummary?.inReview || 0 }}</span>
            </div>
            <div class="summary-item">
              <span class="summary-label">Done</span>
              <span class="summary-value">{{ taskSummary?.done || 0 }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [
    `
      .dashboard-container {
        padding: 20px;
        max-width: 1400px;
        margin: 0 auto;
      }

      h1 {
        font-size: 28px;
        margin-bottom: 30px;
        color: #333;
      }

      .dashboard-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
        gap: 20px;
      }

      .dashboard-card {
        background: white;
        border-radius: 8px;
        padding: 20px;
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
      }

      h2 {
        font-size: 18px;
        margin-bottom: 15px;
        color: #555;
      }

      .task-list {
        display: flex;
        flex-direction: column;
        gap: 10px;
      }

      .empty-state {
        text-align: center;
        color: #999;
        padding: 20px;
      }

      .summary-card .summary-content {
        display: grid;
        grid-template-columns: repeat(2, 1fr);
        gap: 15px;
      }

      .summary-item {
        padding: 15px;
        background: #f5f5f5;
        border-radius: 6px;
        text-align: center;
      }

      .summary-label {
        display: block;
        font-size: 12px;
        color: #999;
        text-transform: uppercase;
        margin-bottom: 5px;
      }

      .summary-value {
        display: block;
        font-size: 24px;
        font-weight: bold;
        color: #2196f3;
      }
    `,
  ],
})
export class DashboardComponent implements OnInit {
  todayTasks: Task[] = [];
  overdueTasks: Task[] = [];
  taskSummary: any = {};

  constructor(private taskService: TaskService) {}

  ngOnInit(): void {
    forkJoin({
      today: this.taskService.getTodayTasks(),
      overdue: this.taskService.getOverdueTasks(),
      all: this.taskService.getTasks(),
    }).subscribe(({ today, overdue, all }) => {
      this.todayTasks = today;
      this.overdueTasks = overdue;
      this.computeSummary(all);
    });
  }

  private computeSummary(tasks: Task[]): void {
    this.taskSummary = {
      todo: tasks.filter((t) => t.status === 'ToDo').length,
      inProgress: tasks.filter((t) => t.status === 'InProgress').length,
      inReview: tasks.filter((t) => t.status === 'InReview').length,
      done: tasks.filter((t) => t.status === 'Done').length,
    };
  }

  onTaskClick(task: Task): void {
    // Navigate to task detail
  }
}