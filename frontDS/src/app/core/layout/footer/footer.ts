import { Component, inject, computed } from '@angular/core';
import { AuthService } from '../../auth/auth.service';

@Component({
  selector: 'app-footer',
  standalone: true,
  template: `
    <footer class="app-footer">
      @if (authService.currentUser(); as user) {
        <div class="user-info">
          <span class="role">{{ userRoleLabel() }}:</span>
          <span class="name">{{ primeiroNome() }}</span>
        </div>
      }
    </footer>
  `,
  styles: [`
    .app-footer {
      height: 50px;
      background-color: white;
      border-top: 2px solid #000; 
      display: flex;
      align-items: center;
      padding: 0 24px;
      position: fixed; 
      bottom: 0;
      width: 100%;
      z-index: 1000;
    }

    .user-info {
      font-size: 18px;
      color: #000;
      font-family: sans-serif;
    }

    .role {
      font-weight: 700;
      margin-right: 6px;
    }

    .name {
      font-weight: 400; /* Normal */
      /* color: #d32f2f;  <-- Se quisesse vermelho, seria aqui */
    }
  `]
})
export class FooterComponent {
  authService = inject(AuthService);

  
  userRoleLabel = computed(() => {
    const role = this.authService.currentUser()?.role;
    if (role === 'CLIENTE') return 'Cliente';
    if (role === 'FUNCIONARIO') return 'Funcionário';
    if (role === 'ADMIN') return 'Admin';
    return '';
  });

  
  primeiroNome = computed(() => {
    const nomeCompleto = this.authService.currentUser()?.nome || '';
    return nomeCompleto.split(' ')[0]; 
  });
}
