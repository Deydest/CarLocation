import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar } from '@angular/material/snack-bar';
import { AuthService } from '../../../core/auth/auth.service';
import { CpfMaskDirective } from "../../../shared/directives/cpf-mask";

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    ReactiveFormsModule, MatCardModule, MatInputModule,
    MatButtonModule, MatIconModule, RouterLink,
    CpfMaskDirective
],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {
  private fb = inject(FormBuilder);
  private authService = inject(AuthService);
  private router = inject(Router);
  private snackBar = inject(MatSnackBar);

  hidePassword = signal(true);
  loading = signal(false);

  form = this.fb.group({
    cpf: ['', [Validators.required]],
    senha: ['', [Validators.required, Validators.minLength(6)]]
  });

  async onSubmit() {
    if (this.form.invalid) return;

    this.loading.set(true);
    const formValues = this.form.getRawValue();
    const cpfLimpo = formValues.cpf?.replace(/\D/g, '') || ''; //cpf sem ponto e barra
    try {
      
      await this.authService.login({
        login: cpfLimpo!, 
        senha: formValues.senha!
      });

     

    } catch (error) {
      console.error(error);
      this.snackBar.open('CPF ou senha inválidos!', 'Fechar', { duration: 3000 });

    } finally {
      this.loading.set(false);
    }
  }

  togglePassword(event: MouseEvent) {
    event.preventDefault();
    this.hidePassword.update(value => !value);
  }
}
