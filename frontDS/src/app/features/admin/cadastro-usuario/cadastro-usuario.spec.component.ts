import { Component, inject, Input, OnInit, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar } from '@angular/material/snack-bar';

import { UsuarioService } from '../../../core/services/usuario.service';
import { FuncionarioService } from '../../../core/services/funcionario.service';
import { ClienteService } from '../../../core/services/cliente.service';
import { CpfMaskDirective } from '../../../shared/directives/cpf-mask';
import { Usuario } from '../../../domain/usuario.model';

@Component({
  selector: 'app-cadastro-usuario',
  standalone: true,
  imports: [
    ReactiveFormsModule, MatCardModule, MatInputModule, 
    MatButtonModule, MatIconModule, RouterLink, CpfMaskDirective
  ],
  templateUrl: './cadastro-usuario.component.html',
  styleUrl: './cadastro-usuario.component.scss'
})
export class CadastroUsuarioComponent implements OnInit {
  private fb = inject(FormBuilder);
  private usuarioService = inject(UsuarioService);
  private funcionarioService = inject(FuncionarioService); 
  private clienteService = inject(ClienteService);
  private router = inject(Router);
  private snackBar = inject(MatSnackBar);

  @Input() id?: string; 

  usuarioEdicao = signal<Usuario | null>(null);
  loading = signal(false);
  isEdicao = signal(false);

  form = this.fb.group({
    nome: ['', [Validators.required, Validators.minLength(3)]],
    cpf: ['', [Validators.required]], 
    telefone: ['', [Validators.required]],
    senha: ['', [Validators.required, Validators.minLength(6)]]
  });

  ngOnInit() {
    
    if (this.id) {
      this.isEdicao.set(true);
      
      const senhaControl = this.form.controls['senha'];
      
      senhaControl.setValidators([Validators.minLength(6)]);
      
      senhaControl.updateValueAndValidity(); 

      this.carregarUsuario(Number(this.id));
    }
  }

  async carregarUsuario(id: number) {
    this.loading.set(true);
    try {
      
      const usuario = await this.usuarioService.buscarPorId(id);
      this.usuarioEdicao.set(usuario);

      this.form.patchValue({
        nome: usuario.nome,
        cpf: usuario.cpf,
        telefone: usuario.telefone
      });
      // CPF não muda na edição
      this.form.controls['cpf'].disable();

    } catch (e) {
      this.snackBar.open('Erro ao carregar usuário', 'Fechar');
      this.router.navigate(['/admin/usuarios']);
    } finally {
      this.loading.set(false);
    }
  }

  async onSubmit() {
    if (this.form.invalid) return;
    this.loading.set(true);

    const values = this.form.getRawValue();
    var cpfLimpo = values.cpf;
    if(values.cpf){
       cpfLimpo = values.cpf.replace(/\D/g, '') || '';
    }
    
    try {
      if (this.isEdicao()) {
       
        
        // edicao
        const usuario = this.usuarioEdicao()!;
        
        const payload = {
          nome: values.nome!,
          telefone: values.telefone!,
          senha: values.senha ? values.senha : undefined
        };

        
        if (usuario.role === 'CLIENTE') {
            //PUT /api/clientes/{id}
            await this.clienteService.atualizar(usuario.id, payload);
        } 
        else if (usuario.role === 'FUNCIONARIO' || usuario.role === 'ADMIN') {
            // PUT /api/funcionarios/{id}
            await this.funcionarioService.atualizar(usuario.id, payload);
        }

        this.snackBar.open('Usuário atualizado com sucesso!', 'OK');

      } else {
          //criacao
          const payloadFuncionario = {
          nome: values.nome!,
          cpf: cpfLimpo!,
          telefone: values.telefone!,
          senha: values.senha!
        };  

        await this.funcionarioService.criar(payloadFuncionario);
        this.snackBar.open('Funcionário criado com sucesso!', 'OK');
      }


      this.router.navigate(['/admin/usuarios']);

    } catch (err) {
      this.snackBar.open('Erro ao salvar.', 'Fechar');
    } finally {
      this.loading.set(false);
    }
  }
}