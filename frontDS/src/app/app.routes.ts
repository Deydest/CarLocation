import { Routes } from '@angular/router';
import { authGuard } from '../app/core/auth/auth.guard';
import {guestGuard} from '../app/core/auth/auth.guard'

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  },

  {
    path: 'login',

    canActivate: [guestGuard],
    loadComponent: () => import('./features/auth/login/login.component')
      .then(m => m.LoginComponent)
  },

  {
    path: 'register', 
    canActivate: [guestGuard],
    loadComponent: () => import('./features/auth/register/register.component')
      .then(m => m.RegisterComponent)
  },

  {
    path: '',
    canActivate: [authGuard], 
    children: [

      //Perfil e DashBoard
      {
        path: 'home',
        loadComponent: () => import('./features/home/home.component').then(m => m.HomeComponent)
      },
      {
        path: 'perfil',
        loadComponent: () => import('./features/perfil/perfil.component').then(m => m.PerfilComponent)
      },

      //Veiculos
      {
        path: 'veiculos',
        loadComponent: () => import('./features/veiculos/lista/lista.component').then(m => m.ListaVeiculosComponent)
      },
      // Cadastro/Edição (Restrito a Funcionários)
      {
        path: 'veiculos/novo',
        data: { roles: ['FUNCIONARIO', 'ADMIN'] },
        loadComponent: () => import('./features/veiculos/cadastro/cadastro.component').then(m => m.CadastroVeiculoComponent)
      },
      {
        path: 'veiculos/editar/:id',
        data: { roles: ['FUNCIONARIO', 'ADMIN'] },
        loadComponent: () => import('./features/veiculos/cadastro/cadastro.component').then(m => m.CadastroVeiculoComponent)
      },

      // --- LOCAÇÕES (CLIENTE) ---
      {
        path: 'locacoes/nova',
        data: { roles: ['CLIENTE'] },
        loadComponent: () => import('./features/veiculos/catalogo-veiculos/catalogo-veiculos.component').then(m => m.CatalogoVeiculosComponent)
      },
      {
        path: 'locacoes/confirmar/:id',
        data: { roles: ['CLIENTE'] },
        loadComponent: () => import('./features/locacoes/confirmar-locacao/confirmar-locacao.component').then(m => m.ConfirmarLocacaoComponent)
      },
      {
        path: 'locacoes/minhas',
        data: { roles: ['CLIENTE'] },
        loadComponent: () => import('./features/locacoes/minhas-locacoes/minhas-locacoes.component').then(m => m.MinhasLocacoesComponent)
      },

      // --- LOCAÇÕES (FUNCIONÁRIO) ---
      {
        path: 'locacoes/gerenciar',
        data: { roles: ['FUNCIONARIO', 'ADMIN'] },
        loadComponent: () => import('./features/locacoes/gerenciar-locacoes/gerenciar-locacao.component').then(m => m.GerenciarLocacoesComponent)
      },
      { 
        path: 'admin/funcionarios/novo',
        data: { roles: ['FUNCIONARIO', 'ADMIN'] },
        loadComponent: () => import('./features/admin/cadastro-usuario/cadastro-usuario.spec.component').then(m => m.CadastroUsuarioComponent) 
      },
      
      { 
        path: 'admin/usuarios/editar/:id',
        data: { roles: ['FUNCIONARIO', 'ADMIN'] },
        loadComponent: () => import('./features/admin/cadastro-usuario/cadastro-usuario.spec.component').then(m => m.CadastroUsuarioComponent) 
      },
      
      {
        path: 'locacoes/finalizar/:id',
        data: { roles: ['FUNCIONARIO', 'ADMIN'] },
        loadComponent: () => import('./features/locacoes/finalizar-locacoes/finalizar-locacao.component').then(m => m.FinalizarLocacaoComponent)
      },
      {
        path: 'admin/usuarios',
        data: { roles: ['FUNCIONARIO', 'ADMIN'] },
        loadComponent: () => import('./features/admin/list-usuarios.component/list-usuarios.component').then(m => m.ListaUsuariosComponent)
      },
      {
        path: 'admin/cupons',
        data: { roles: ['FUNCIONARIO', 'ADMIN'] },
        loadComponent: () => import('./features/cupons/gerenciar-cupom/gerenciar-cupom.component').then(m => m.ListaCuponsComponent)
      },
      {
        path: 'admin/cupons/cadastro',
        data: { roles: ['FUNCIONARIO', 'ADMIN'] },
        loadComponent: () => import('./features/cupons/novo-cupom/cadastrar-cupom.component').then(m => m.CadastrarCupomComponent)
      },
      {
        path: 'admin/cupons/editar/:id',
        data: { roles: ['FUNCIONARIO', 'ADMIN'] },
        loadComponent: () => import('./features/cupons/novo-cupom/cadastrar-cupom.component').then(m => m.CadastrarCupomComponent)
      }

    ]
  },

  {
    path: '**',
    loadComponent: () => import('./features/not-found/not-found.component')
      .then(m => m.NotFoundComponent)
  }
];
