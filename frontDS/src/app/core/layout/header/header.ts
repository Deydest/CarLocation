import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router'; // Importante para o redirecionamento
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { AuthService } from '../../auth/auth.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [MatToolbarModule, MatButtonModule, MatIconModule, RouterLink],
  template: `
    <mat-toolbar class="app-toolbar">

      <button mat-icon-button routerLink="/home" class="logo-btn" aria-label="Ir para Home">
        <mat-icon class="logo-icon">directions_car</mat-icon>
      </button>

      <span class="spacer"></span>

      @if (authService.currentUser()) {
        <button mat-icon-button (click)="logout()" title="Sair">
          <mat-icon>logout</mat-icon> </button>
      }
    </mat-toolbar>
  `,
  styles: [`
    .app-toolbar {
      background-color: white; 
      color: #333; 
      border-bottom: 2px solid #000; 
      box-shadow: none; 
    }

    .spacer { flex: 1 1 auto; }

    .logo-btn {
      margin-left: -8px;
    }

    .logo-icon {
      font-size: 32px; 
      width: 32px;
      height: 32px;
      color: #3f51b5; 
    }
  `]
})
export class HeaderComponent {
  authService = inject(AuthService);

  logout() {
    this.authService.logout();
  }
}
