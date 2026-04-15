import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from './api.service';
import { Project, CreateProjectDto } from '../models/project.model';

@Injectable({
  providedIn: 'root',
})
export class ProjectService {
  constructor(private api: ApiService) {}

  getProjects(): Observable<Project[]> {
    return this.api.get<Project[]>('/projects');
  }

  getProjectById(id: string): Observable<Project> {
    return this.api.get<Project>(`/projects/${id}`);
  }

  createProject(project: CreateProjectDto): Observable<Project> {
    return this.api.post<Project>('/projects', project);
  }

  updateProject(id: string, project: Partial<Project>): Observable<Project> {
    return this.api.patch<Project>(`/projects/${id}`, project);
  }

  deleteProject(id: string): Observable<void> {
    return this.api.delete<void>(`/projects/${id}`);
  }

  getProjectTasks(projectId: string): Observable<any[]> {
    return this.api.get<any[]>(`/projects/${projectId}/tasks`);
  }
}