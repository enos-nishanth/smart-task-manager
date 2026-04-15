import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { TaskService } from '../../../shared/services/task.service';
import { Task } from '../../../shared/models/task.model';
import { TaskCardComponent } from '../../../shared/components/task-card/task-card.component';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [CommonModule, RouterModule, TaskCardComponent],
  template: `
    <div class="task-list-container">
      <div class="task-list-header">
        <h1>My Tasks</h1>
        <a routerLink="/tasks/create" class="btn-new-task">+ New Task</a>
      </div>

      <div class="filters">
        <button
          *ngFor="let status of statuses"
          [class.active]="selectedStatus === status"
          (click)="filterByStatus(status)"
        >
          {{ status }}
        </button>
      </div>

      <div class="tasks-grid">
        <app-task-card
          *ngFor="let task of filteredTasks"
          [task]="task"
        ></app-task-card>
      </div>

      <p *ngIf="filteredTasks.length === 0" class="empty-state">
        No tasks found
      </p>
    </div>
  `,
  styles: [
    `
      .task-list-container {
        padding: 20px;
        max-width: 1400px;
        margin: 0 auto;
      }

      .task-list-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 30px;
      }

      h1 {
        font-size: 28px;
      }

      .btn-new-task {
        padding: 10px 20px;
        background-color: #2196f3;
        color: white;
        border: none;
        border-radius: 4px;
        text-decoration: none;
        cursor: pointer;
        font-weight: 500;
      }

      .btn-new-task:hover {
        background-color: #1976d2;
      }

      .filters {
        display: flex;
        gap: 10px;
        margin-bottom: 20px;
      }

      .filters button {
        padding: 8px 16px;
        border: 1px solid #ddd;
        background: white;
        border-radius: 4px;
        cursor: pointer;
        transition: all 0.3s;
      }

      .filters button.active {
        background-color: #2196f3;
        color: white;
        border-color: #2196f3;
      }

      .tasks-grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
        gap: 20px;
      }

      .empty-state {
        text-align: center;
        color: #999;
        padding: 40px;
      }
    `,
  ],
})
export class TaskListComponent implements OnInit {
  tasks: Task[] = [];
  filteredTasks: Task[] = [];
  selectedStatus: string | null = null;
  statuses = ['All', 'ToDo', 'InProgress', 'InReview', 'Done'];

  constructor(private taskService: TaskService) {}

  ngOnInit(): void {
    this.loadTasks();
  }

  private loadTasks(): void {
    this.taskService.getTasks().subscribe((tasks) => {
      this.tasks = tasks;
      this.filterByStatus('All');
    });
  }

  filterByStatus(status: string): void {
    this.selectedStatus = status;
    if (status === 'All') {
      this.filteredTasks = this.tasks;
    } else {
      this.filteredTasks = this.tasks.filter((t) => t.status === status);
    }
  }
}