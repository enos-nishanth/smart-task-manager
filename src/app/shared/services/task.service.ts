import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { ApiService } from './api.service';
import {
  Task,
  CreateTaskDto,
  TaskFilter,
  Subtask,
  TimeLog,
} from '../models/task.model';

@Injectable({
  providedIn: 'root',
})
export class TaskService {
  private tasksSubject = new BehaviorSubject<Task[]>([]);
  public tasks$ = this.tasksSubject.asObservable();

  constructor(private api: ApiService) {}

  getTasks(filters?: TaskFilter): Observable<Task[]> {
    return this.api.get<Task[]>('/tasks', filters);
  }

  getTaskById(id: string): Observable<Task> {
    return this.api.get<Task>(`/tasks/${id}`);
  }

  createTask(task: CreateTaskDto): Observable<Task> {
    return this.api.post<Task>('/tasks', task);
  }

  updateTask(id: string, task: Partial<Task>): Observable<Task> {
    return this.api.patch<Task>(`/tasks/${id}`, task);
  }

  deleteTask(id: string): Observable<void> {
    return this.api.delete<void>(`/tasks/${id}`);
  }

  updateTaskStatus(id: string, status: string): Observable<Task> {
    return this.api.patch<Task>(`/tasks/${id}/status`, { status });
  }

  getTodayTasks(): Observable<Task[]> {
    return this.api.get<Task[]>('/tasks/today');
  }

  getOverdueTasks(): Observable<Task[]> {
    return this.api.get<Task[]>('/tasks/overdue');
  }

  addSubtask(taskId: string, title: string): Observable<Subtask> {
    return this.api.post<Subtask>(`/tasks/${taskId}/subtasks`, { title });
  }

  toggleSubtask(subtaskId: string): Observable<Subtask> {
    return this.api.patch<Subtask>(`/subtasks/${subtaskId}/toggle`, {});
  }

  deleteSubtask(subtaskId: string): Observable<void> {
    return this.api.delete<void>(`/subtasks/${subtaskId}`);
  }

  addComment(taskId: string, text: string): Observable<any> {
    return this.api.post(`/tasks/${taskId}/comments`, { commentText: text });
  }

  getComments(taskId: string): Observable<any[]> {
    return this.api.get(`/tasks/${taskId}/comments`);
  }

  addTimeLog(taskId: string, log: TimeLog): Observable<TimeLog> {
    return this.api.post<TimeLog>(`/tasks/${taskId}/timelogs`, log);
  }

  getTimeLogs(taskId: string): Observable<TimeLog[]> {
    return this.api.get<TimeLog[]>(`/tasks/${taskId}/timelogs`);
  }

  assignTask(taskId: string, userIds: string[]): Observable<Task> {
    return this.api.post(`/tasks/${taskId}/assign`, { userIds });
  }

  watchTask(taskId: string): Observable<void> {
    return this.api.post<void>(`/tasks/${taskId}/watch`, {});
  }

  unwatchTask(taskId: string): Observable<void> {
    return this.api.delete<void>(`/tasks/${taskId}/watch`);
  }

  exportTasks(
    format: 'csv' | 'pdf',
    filters?: TaskFilter
  ): Observable<Blob> {
    return this.api.get<Blob>(`/tasks/export?format=${format}`, filters);
  }
}