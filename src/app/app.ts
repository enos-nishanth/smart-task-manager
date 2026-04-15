import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from './shared/components/navbar/navbar.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, NavbarComponent],
  template: `
    <app-navbar></app-navbar>
    <main class="main-content">
      <router-outlet></router-outlet>
    </main>
  `,
  styles: [
    `
      .main-content {
        margin-left: 250px;
        padding: 20px;
        min-height: 100vh;
      }
      @media (max-width: 768px) {
        .main-content {
          margin-left: 0;
        }
      }
    `,
  ],
})
export class AppComponent {}