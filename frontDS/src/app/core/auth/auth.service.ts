import { Injectable, signal, computed, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { firstValueFrom } from 'rxjs';
import { Cliente } from '../../domain/cliente.model';
import { Funcionario } from '../../domain/funcionario.model';
import { Usuario, UserRole } from '../../domain/usuario.model';

interface AuthResponse {
  token?: string; 
  nome: string;
  role: UserRole;
  cpf: string;
  telefone?: string; 
  id?: number;
}

export interface RegisterData {
  nome: string;
  cpf: string;
  telefone: string;
  senha: string;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private http = inject(HttpClient);
  private router = inject(Router);
  private readonly API_BASE = 'http://localhost:8080/api';


  sessionCliente = signal<Cliente | null>(null);
  sessionFuncionario = signal<Funcionario | null>(null);

  currentUser = computed(() => {
    if (this.sessionCliente()) return this.sessionCliente()!.usuario;
    if (this.sessionFuncionario()) return this.sessionFuncionario()!.usuario;
    return null;
  });

  isAuthenticated = computed(() => !!this.currentUser());

  constructor() {

  }

  async login(credentials: { login: string; senha: string }): Promise<void> {
    const response = await firstValueFrom(
      this.http.post<AuthResponse>(`${this.API_BASE}/auth/login`, credentials)
    );

    localStorage.setItem('token', response.token!);

    localStorage.setItem('user_data', JSON.stringify(response));


    this.atualizarEstado(response, response.role);

    this.router.navigate(['/home']);
  }


  async atualizarSessao(): Promise<void> {
    const user = this.currentUser();


    if (!user) return;

    try {
      const endpoint = user.role === 'CLIENTE' ? 'clientes' : 'funcionarios';

      const dadosFrescos = await firstValueFrom(
        this.http.get<any>(`${this.API_BASE}/${endpoint}/me`)
      );

      const dadosParaSalvar = {
        ...dadosFrescos,
        token: localStorage.getItem('token'),
        role: user.role 
      };


      localStorage.setItem('user_data', JSON.stringify(dadosParaSalvar));

      this.atualizarEstado(dadosParaSalvar, user.role);

      console.log('Sessão sincronizada e Role preservada:', user.role);
    } catch (error) {
      console.error('Erro ao atualizar sessão', error);
    }
  }

  async register(dados: RegisterData): Promise<void> {
    await firstValueFrom(
      this.http.post<void>(`${this.API_BASE}/auth/register`, dados)
    );
  }


  logout() {
    localStorage.clear();
    this.sessionCliente.set(null);
    this.sessionFuncionario.set(null);
    this.router.navigate(['/login']);
  }


  private atualizarEstado(dados: AuthResponse, role: UserRole) {
  
    const usuarioMontado: Usuario = {
      id: dados.id || 0,
      nome: dados.nome,
      cpf: dados.cpf,
      telefone: dados.telefone || '',
      role: role
    };


    if (role === 'CLIENTE') {
      this.sessionCliente.set({
        id: dados.id || 0,
        usuario: usuarioMontado
      });
      this.sessionFuncionario.set(null);
    }
    else {
      this.sessionFuncionario.set({
        id: dados.id || 0,
        usuario: usuarioMontado
      });
      this.sessionCliente.set(null);
    }
  }

  public recuperarSessao(): Promise<void> {
  return new Promise((resolve) => {
    const token = localStorage.getItem('token');
    const userData = localStorage.getItem('user_data');

    if (token && userData) {
      try {
        const parsedData = JSON.parse(userData);

        this.atualizarEstado(parsedData, parsedData.role);
        console.log('Sessão restaurada com sucesso!');
      } catch (e) {
        console.error('Erro ao restaurar sessão (JSON inválido)');
        this.logout();
      }
    }


    resolve();
  });
}
}
