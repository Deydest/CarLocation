import { Component, inject, OnInit, Input, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { CommonModule, DatePipe } from '@angular/common';

import { MatCardModule } from '@angular/material/card';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';

import { CupomService } from '../../../core/services/cupom.service';
import { Cupom, CupomRequest } from '../../../domain/cupom.model';

@Component({
  selector: 'app-cadastrar-cupom',
  standalone: true,
  imports: [
    CommonModule, ReactiveFormsModule, RouterLink,
    MatCardModule, MatInputModule, MatButtonModule, MatIconModule, MatDatepickerModule, MatNativeDateModule
  ],
  providers: [
    DatePipe, 
  ],
  templateUrl: './cadastrar-cupom.component.html',
  styleUrl: './cadastrar-cupom.component.scss'
})
export class CadastrarCupomComponent implements OnInit {
  private fb = inject(FormBuilder);
  private cupomService = inject(CupomService);
  private router = inject(Router);
  private snackBar = inject(MatSnackBar);
  private datePipe = inject(DatePipe);
  

  @Input() id?: string; 
  
  idEdicao: number | null = null;
  loading = signal(false);
  minDate = new Date(); 

  form = this.fb.group({
    codigo: ['', [Validators.required, Validators.maxLength(50)]],
    descricao: ['', [Validators.required]],
    desconto: [0, [Validators.required, Validators.min(1), Validators.max(100)]],
    dataValidade: [null as Date | null, Validators.required]
  });

  ngOnInit() {
    if (this.id) {
      this.idEdicao = Number(this.id);
      this.carregarDados(this.idEdicao);
    }
  }

  async carregarDados(id: number) {
    this.loading.set(true);
    try {
  
      const cupom = await this.cupomService.buscarPorId(id); 
      
      let dataValidadeLocal: Date | null = null;
      
      if (cupom.dataValidade) {

        const dateString = cupom.dataValidade.substring(0, 10);
        

        dataValidadeLocal = new Date(dateString + 'T12:00:00'); 
      }
      

      this.form.patchValue({
        ...cupom,
        dataValidade: dataValidadeLocal 
      });

    } catch (err) {
      this.snackBar.open('Cupom não encontrado.', 'Fechar');
      this.router.navigate(['/admin/cupons']);
    } finally {
      this.loading.set(false);
    }
  }

  async onSubmit() {
    if (this.form.invalid) return;
    this.loading.set(true);

    try {
      const values = this.form.getRawValue();


      const dataValidadeISO = this.datePipe.transform(values.dataValidade, 'yyyy-MM-dd');

      const payload: CupomRequest = {
        codigo: values.codigo!,
        descricao: values.descricao!,
        desconto: values.desconto!,
        dataValidade: dataValidadeISO! 
      };

      if (this.idEdicao) {

        await this.cupomService.atualizar(this.idEdicao, payload);
        this.snackBar.open('Cupom atualizado!', 'OK');
      } else {

        await this.cupomService.criar(payload);
        this.snackBar.open('Cupom criado com sucesso!', 'OK');
      }
      
      this.router.navigate(['/admin/cupons']);
    } catch (e) {
      this.snackBar.open('Erro ao salvar o cupom.', 'Fechar');
    } finally {
      this.loading.set(false);
    }
  }
}