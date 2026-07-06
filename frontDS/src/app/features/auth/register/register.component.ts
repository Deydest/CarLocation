import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar } from '@angular/material/snack-bar'; 
import { AuthService, RegisterData } from '../../../core/auth/auth.service';
import { CpfMaskDirective } from '../../../shared/directives/cpf-mask';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [
    ReactiveFormsModule, MatCardModule, MatInputModule,
    MatButtonModule, MatIconModule, RouterLink,CpfMaskDirective
  ],
  templateUrl: './register.component.html',
  styleUrl: './register.component.scss'
})
export class RegisterComponent {
  private fb = inject(FormBuilder);
  private authService = inject(AuthService);
  private router = inject(Router);
  private snackBar = inject(MatSnackBar); 

  hidePassword = signal(true);
  loading = signal(false);

  form = this.fb.group({
    nome: ['', [Validators.required, Validators.minLength(3)]],
    cpf: ['', [Validators.required]],
    telefone: ['', [Validators.required]],
    senha: ['', [Validators.required, Validators.minLength(6)]]
  });


  async onSubmit() {
  if (this.form.invalid) return;
  this.loading.set(true);

  try {
    const dados = this.form.getRawValue() as RegisterData;
    const cpfLimpo = dados.cpf?.replace(/\D/g, '') || '';
    dados.cpf = cpfLimpo;

    await this.authService.register(dados);

    this.snackBar.open('Conta criada! Faça login.', 'OK', { duration: 4000 });
    this.router.navigate(['/login']);

  } catch (error) {
    console.error(error);
    this.snackBar.open('CPF ou senha inválidos!', 'Fechar', { duration: 3000 });
  } finally {
    this.loading.set(false);
  }
}


  togglePassword(event: MouseEvent) {
    event.preventDefault(); 
    this.hidePassword.update(val => !val);
  }
}
