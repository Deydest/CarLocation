import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from './core/layout/header/header';
import { FooterComponent } from './core/layout/footer/footer';
import { AuthService } from './core/auth/auth.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, HeaderComponent, FooterComponent],
  template: `
    <div class="app-container">

      @if (authService.isAuthenticated()) {
        <app-header></app-header>
      }

      <main class="content">
        <router-outlet></router-outlet>
      </main>

      @if (authService.isAuthenticated()) {
        <app-footer></app-footer>
      }

    </div>
  `,
  styles: [`
    .app-container {
      display: flex;
      flex-direction: column;
      min-height: 100vh;
    }
    .content {
      flex: 1; 
      background-color: #fafafa;
      padding-bottom: 60px;
    }
  `]
})
export class AppComponent {
  authService = inject(AuthService);
}
