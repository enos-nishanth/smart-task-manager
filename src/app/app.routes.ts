import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'dashboard',
    pathMatch: 'full',
  },
  {
    path: 'login',
    loadComponent: () =>
      import('./modules/auth/login/login').then(
        (m) => m.LoginComponent
      ),
  },
  {
    path: 'dashboard',
    loadComponent: () =>
      import('./modules/dashboard/dashboard.component').then(
        (m) => m.DashboardComponent
      ),
    canActivate: [authGuard],
  },
  {
    path: 'tasks',
    loadComponent: () =>
      import('./modules/tasks/task-list/task-list.component').then(
        (m) => m.TaskListComponent
      ),
    canActivate: [authGuard],
  },
  {
    path: 'tasks/:id',
    loadComponent: () =>
      import('./modules/tasks/task-detail/task-detail.component').then(
        (m) => m.TaskDetailComponent
      ),
    canActivate: [authGuard],
  },
  {
    path: 'tasks/create',
    loadComponent: () =>
      import('./modules/tasks/create-task/create-task.component').then(
        (m) => m.CreateTaskComponent
      ),
    canActivate: [authGuard],
  },
  // {
  //   path: 'projects',
  //   loadComponent: () =>
  //     import('./modules/projects/project-list/project-list.component').then(
  //       (m) => m.ProjectListComponent
  //     ),
  //   canActivate: [authGuard],
  // },
  // {
  //   path: 'reports',
  //   loadComponent: () =>
  //     import('./modules/reports/reports/reports.component').then(
  //       (m) => m.ReportsComponent
  //     ),
  //   canActivate: [authGuard],
  // },
];