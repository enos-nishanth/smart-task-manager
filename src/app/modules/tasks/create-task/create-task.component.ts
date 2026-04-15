import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { Router } from '@angular/router';
import { TaskService } from '../../../shared/services/task.service';
import { ProjectService } from '../../../shared/services/project.service';
import { Project } from '../../../shared/models/project.model';

@Component({
  selector: 'app-create-task',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="create-task-container">
      <h1>Create New Task</h1>

      <form [formGroup]="taskForm" (ngSubmit)="submitTask()">
        <div class="form-group">
          <label>Task Title *</label>
          <input
            type="text"
            formControlName="title"
            placeholder="Enter task title"
            class="form-input"
          />
        </div>

        <div class="form-group">
          <label>Description</label>
          <textarea
            formControlName="description"
            placeholder="Enter task description"
            class="form-textarea"
            rows="4"
          ></textarea>
        </div>

        <div class="form-row">
          <div class="form-group">
            <label>Due Date *</label>
            <input
              type="date"
              formControlName="dueDate"
              class="form-input"
            />
          </div>

          <div class="form-group">
            <label>Priority *</label>
            <select formControlName="priority" class="form-select">
              <option value="">Select Priority</option>
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
              <option value="Critical">Critical</option>
            </select>
          </div>
        </div>

        <div class="form-row">
          <div class="form-group">
            <label>Project</label>
            <select formControlName="projectId" class="form-select">
              <option value="">Select Project</option>
              <option *ngFor="let project of projects" [value]="project.projectId">
                {{ project.name }}
              </option>
            </select>
          </div>

          <div class="form-group">
            <label>Category *</label>
            <select formControlName="categoryId" class="form-select">
              <option value="">Select Category</option>
              <option value="Work">Work</option>
              <option value="Personal">Personal</option>
              <option value="Shopping">Shopping</option>
              <option value="Health">Health</option>
            </select>
          </div>
        </div>

        <div class="form-actions">
          <button type="submit" [disabled]="!taskForm.valid" class="btn-primary">
            Create Task
          </button>
          <button type="button" (click)="cancel()" class="btn-secondary">
            Cancel
          </button>
        </div>
      </form>
    </div>
  `,
  styles: [
    `
      .create-task-container {
        max-width: 600px;
        margin: 0 auto;
        padding: 20px;
      }

      h1 {
        font-size: 28px;
        margin-bottom: 30px;
      }

      .form-group {
        margin-bottom: 20px;
      }

      label {
        display: block;
        margin-bottom: 8px;
        font-weight: 500;
        color: #333;
      }

      .form-input,
      .form-textarea,
      .form-select {
        width: 100%;
        padding: 10px;
        border: 1px solid #ddd;
        border-radius: 4px;
        font-size: 14px;
      }

      .form-input:focus,
      .form-textarea:focus,
      .form-select:focus {
        outline: none;
        border-color: #2196f3;
        box-shadow: 0 0 5px rgba(33, 150, 243, 0.3);
      }

      .form-row {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 15px;
      }

      .form-actions {
        display: flex;
        gap: 10px;
        margin-top: 30px;
      }

      .btn-primary,
      .btn-secondary {
        padding: 12px 24px;
        border: none;
        border-radius: 4px;
        font-size: 14px;
        cursor: pointer;
        font-weight: 500;
      }

      .btn-primary {
        background-color: #2196f3;
        color: white;
      }

      .btn-primary:hover:not(:disabled) {
        background-color: #1976d2;
      }

      .btn-primary:disabled {
        opacity: 0.5;
        cursor: not-allowed;
      }

      .btn-secondary {
        background-color: #f5f5f5;
        color: #333;
      }

      .btn-secondary:hover {
        background-color: #eeeeee;
      }
    `,
  ],
})
export class CreateTaskComponent implements OnInit {
  taskForm: FormGroup;
  projects: Project[] = [];

  constructor(
    private fb: FormBuilder,
    private taskService: TaskService,
    private projectService: ProjectService,
    private router: Router
  ) {
    this.taskForm = this.fb.group({
      title: ['', Validators.required],
      description: [''],
      dueDate: ['', Validators.required],
      priority: ['', Validators.required],
      projectId: [''],
      categoryId: ['', Validators.required],
    });
  }

  ngOnInit(): void {
    this.projectService.getProjects().subscribe((projects) => {
      this.projects = projects;
    });
  }

  submitTask(): void {
    if (this.taskForm.valid) {
      const formValue = this.taskForm.value;
      formValue.dueDate = new Date(formValue.dueDate);

      this.taskService.createTask(formValue).subscribe(() => {
        this.router.navigate(['/tasks']);
      });
    }
  }

  cancel(): void {
    this.router.navigate(['/tasks']);
  }
}