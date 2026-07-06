import { Component, inject, computed } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatRippleModule } from '@angular/material/core';
import { MatDividerModule } from '@angular/material/divider';
import { AuthService } from '../../core/auth/auth.service';
import { UserRole } from '../../domain/usuario.model';

interface MenuItem {
  label: string;
  icon: string;
  link: string;
  roles: UserRole[];
}

@Component({
  selector: 'app-home',
  standalone: true,

  imports: [
    RouterLink,
    MatCardModule,
    MatIconModule,
    MatRippleModule,
    MatDividerModule
  ],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {
  private authService = inject(AuthService);


  userName = computed(() => this.authService.currentUser()?.nome || 'Visitante');
  userRole = computed(() => this.authService.currentUser()?.role);

  ngOnInit() {

    this.authService.atualizarSessao();
  }


  private allMenus: MenuItem[] = [
    {
      label: 'Meus Dados',
      icon: 'person_outline',
      link: '/perfil',
      roles: ['CLIENTE', 'FUNCIONARIO']
    },
    {
      label: 'Usuários',
      icon: 'groups',
      link: '/admin/usuarios',
      roles: ['FUNCIONARIO']
    },
    {
      label: 'Veículos',
      icon: 'directions_car',
      link: '/veiculos',
      roles: ['FUNCIONARIO']
    },
    {
      label: 'Alugar Veículo',
      icon: 'key',
      link: '/locacoes/nova',
      roles: ['CLIENTE']
    },
    {
      label: 'Minhas Locações',
      icon: 'calendar_month',
      link: '/locacoes/minhas',
      roles: ['CLIENTE']
    },
    {
      label: 'Gerenciar Locações',
      icon: 'fact_check',
      link: '/locacoes/gerenciar',
      roles: ['FUNCIONARIO']
    },
    {
      label: 'Cupons',
      icon: 'discount',
      link: '/admin/cupons',
      roles: ['FUNCIONARIO']
    }
  ];


  menuItems = computed(() => {
    const role = this.userRole();
    if (!role) return [];
    return this.allMenus.filter(item => item.roles.includes(role));
  });
}
