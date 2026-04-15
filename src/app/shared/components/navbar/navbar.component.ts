import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <nav class="navbar">
      <div class="navbar-brand">
        <h2>Smart Task Manager</h2>
      </div>

      <div class="navbar-menu">
        <a routerLink="/dashboard" routerLinkActive="active">Dashboard</a>
        <a routerLink="/tasks" routerLinkActive="active">Tasks</a>
        <a routerLink="/projects" routerLinkActive="active">Projects</a>
        <a routerLink="/reports" routerLinkActive="active">Reports</a>
      </div>

      <div class="navbar-actions">
        <button (click)="logout()" class="btn-logout">Logout</button>
      </div>
    </nav>
  `,
  styles: [
    `
      .navbar {
        background-color: #2c3e50;
        color: white;
        padding: 15px 20px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
        position: sticky;
        top: 0;
        z-index: 100;
      }

      .navbar-brand h2 {
        margin: 0;
        font-size: 20px;
      }

      .navbar-menu {
        display: flex;
        gap: 20px;
      }

      .navbar-menu a {
        color: white;
        text-decoration: none;
        padding: 8px 12px;
        border-radius: 4px;
        transition: background-color 0.3s;
      }

      .navbar-menu a:hover,
      .navbar-menu a.active {
        background-color: #34495e;
      }

      .navbar-actions {
        display: flex;
        gap: 10px;
      }

      .btn-logout {
        padding: 8px 16px;
        background-color: #e74c3c;
        color: white;
        border: none;
        border-radius: 4px;
        cursor: pointer;
        font-weight: 500;
      }

      .btn-logout:hover {
        background-color: #c0392b;
      }
    `,
  ],
})
export class NavbarComponent {
  constructor(private authService: AuthService) {}

  logout(): void {
    this.authService.logout();
  }
}