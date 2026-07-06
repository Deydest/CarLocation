import { Component, inject, OnInit, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSnackBar } from '@angular/material/snack-bar';
import { HttpClient } from '@angular/common/http';
import { AuthService } from '../../core/auth/auth.service';
import { CpfMaskDirective } from '../../shared/directives/cpf-mask';
import { MatIcon, MatIconModule } from "@angular/material/icon";
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-perfil',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    MatCardModule,
    MatInputModule,
    MatButtonModule,
    CpfMaskDirective,
    MatIcon,
    MatIconModule,
    RouterLink
],
  templateUrl: './perfil.component.html',
  styleUrl: './perfil.component.scss'
})
export class PerfilComponent implements OnInit {
  private fb = inject(FormBuilder);
  private http = inject(HttpClient);
  private authService = inject(AuthService);
  private snackBar = inject(MatSnackBar);

  loading = signal(false);
  private apiUrl = 'http://localhost:8080/api';


  form = this.fb.group({
    nome: ['', [Validators.required, Validators.minLength(3)]],


    cpf: [{ value: '', disabled: true }, [Validators.required]],


    senha: [''],

    telefone: ['', [Validators.required]]
  });

  ngOnInit() {
    this.carregarDados();
  }

  carregarDados() {
    this.loading.set(true);
    const role = this.authService.currentUser()?.role;
    let endpoint = '';


    if (role === 'CLIENTE') endpoint = `${this.apiUrl}/clientes/me`;
    else if (role === 'FUNCIONARIO' || role === 'ADMIN') endpoint = `${this.apiUrl}/funcionarios/me`;

    if (endpoint) {
      this.http.get<any>(endpoint).subscribe({
        next: (dados) => {

          this.form.patchValue({
            nome: dados.nome || dados.usuario.nome,
            cpf: dados.cpf || dados.usuario.cpf, 
            telefone: dados.telefone || dados.usuario.telefone
          });
          this.loading.set(false);
        },
        error: () => {
          this.snackBar.open('Erro ao carregar dados.', 'Fechar');
          this.loading.set(false);
        }
      });
    }
  }

  onSubmit() {
    if (this.form.invalid) return;
    this.loading.set(true);

    const formData = this.form.getRawValue(); 

   
    if (!formData.senha) {
      delete (formData as any).senha;
    }


    const role = this.authService.currentUser()?.role;
    const endpoint = role === 'CLIENTE' ? `${this.apiUrl}/clientes/me` : `${this.apiUrl}/funcionarios/me`;

    this.http.put(endpoint, formData).subscribe({
    next: async () => {
      this.snackBar.open('Dados atualizados com sucesso!', 'OK', { duration: 3000 });


      await this.authService.atualizarSessao();

      this.loading.set(false);

    },
    error: () => {
      this.snackBar.open('Erro ao salvar.', 'Fechar');
      this.loading.set(false);
    }
  });
  }
}
