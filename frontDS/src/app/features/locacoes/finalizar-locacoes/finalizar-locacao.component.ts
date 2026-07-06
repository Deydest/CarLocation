import { Component, inject, OnInit, signal } from '@angular/core';
import { AbstractControl, ValidationErrors, ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { CommonModule, CurrencyPipe, DatePipe } from '@angular/common';

import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field'; 
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar } from '@angular/material/snack-bar';

import { LocacaoService } from '../../../core/services/locacao.service';
import { CupomService } from '../../../core/services/cupom.service'; 
import { FinalizarLocacaoRequest, Locacao } from '../../../domain/locacao.model';

@Component({
  selector: 'app-finalizar-locacao',
  standalone: true,
  imports: [
    CommonModule, ReactiveFormsModule, RouterLink, CurrencyPipe, DatePipe,
    MatCardModule, MatFormFieldModule, MatInputModule,
    MatButtonModule, MatDatepickerModule, MatNativeDateModule, MatIconModule
  ],
  templateUrl: './finalizar-locacao.component.html',
  styleUrl: './finalizar-locacao.component.scss'
})
export class FinalizarLocacaoComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private fb = inject(FormBuilder);
  private locacaoService = inject(LocacaoService);
  private cupomService = inject(CupomService); 
  private snackBar = inject(MatSnackBar);

  locacao = signal<Locacao | null>(null);
  
  valorTotalCalculado = signal(0);
  diasCalculados = signal(0);
  percentualDesconto = signal(0); 
  
  loading = signal(false);

  form = this.fb.group({
    dataEntrega: [
      new Date(), 
      [Validators.required, this.dataEntregaValidator.bind(this)]
    ],
    observacao: [''],
    quilometragemAtual: [
      null as number | null, 
      [Validators.required, Validators.min(0), this.maiorQueInicialValidator.bind(this)]
    ]
  });

  
  maiorQueInicialValidator(control: AbstractControl): ValidationErrors | null {
    const quilometragemAtual = control.value;
    const quilometragemInicial = this.locacao()?.veiculo?.quilometragem;

    if (!quilometragemInicial || quilometragemAtual === null || quilometragemAtual === undefined) {
        return null; 
    }
    if (quilometragemAtual <= quilometragemInicial) {
        return { quilometragemInvalida: true };
    }
    return null;
  }

  dataEntregaValidator(control: AbstractControl): ValidationErrors | null {
    const dataEntrega = control.value;
    const locacao = this.locacao(); 

    if (!locacao || !dataEntrega) {
      return null; 
    }

    const entregaDate = new Date(dataEntrega);
    const retiradaDate = new Date(locacao.dataRetirada);

    entregaDate.setHours(0, 0, 0, 0);
    retiradaDate.setHours(0, 0, 0, 0);

    if (entregaDate.getTime() < retiradaDate.getTime()) {
      return { dataInvalida: true };
    }
    return null;
  }

  ngOnInit() {
    const id = Number(this.route.snapshot.params['id']);
    this.carregarLocacao(id);

    this.form.controls['dataEntrega'].valueChanges.subscribe(() => this.calcularTotal());
  }

  async carregarLocacao(id: number) {
    try {
      const dados = await this.locacaoService.buscarPorId(id);
      this.locacao.set(dados);

      
      if (dados.cupom) {
        try {
          
          this.percentualDesconto.set(dados.cupom.desconto);
        } catch (error) {
          console.warn('Erro ao validar cupom existente na locação', error);
        }
      }

      
      this.calcularTotal(); 
      
      if (dados.dataEntrega !== null) {
          this.form.disable(); 
          this.snackBar.open('Locação está finalizada. Modo Visualização.', 'OK', { duration: 5000 });
      }

    } catch (e) {
      this.snackBar.open('Locação não encontrada', 'Fechar');
      this.router.navigate(['/locacoes/gerenciar']);
    }
  }

  calcularTotal() {
    const loc = this.locacao();
    const dataEntregaRaw = this.form.get('dataEntrega')?.value;

    if (loc && dataEntregaRaw) {
      const dataRetirada = new Date(loc.dataRetirada);
      const dataEntrega = new Date(dataEntregaRaw);

      
      let total = this.locacaoService.calcularPrevia(
        loc.veiculo.valorDiaria,
        dataRetirada,
        dataEntrega
      );

      
      const desconto = this.percentualDesconto();
      if (desconto > 0) {
        
        total = total - (total * (desconto / 100));
        
      }

      const diffTime = Math.abs(dataEntrega.getTime() - dataRetirada.getTime());
      const dias = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) || 1;

      this.diasCalculados.set(dias);
      this.valorTotalCalculado.set(total);
    }
  }

  async onSubmit() {
    if (this.form.invalid || !this.locacao()) return;
    this.loading.set(true);
    
    const formValues = this.form.getRawValue();

    try {
      const dadosEnvio: FinalizarLocacaoRequest = {
        dataEntrega: formValues.dataEntrega!.toISOString(),
        observacao: formValues.observacao || '',
        quilometragem: formValues.quilometragemAtual!,
        
      };

      await this.locacaoService.finalizar(this.locacao()!.id, dadosEnvio);

      this.snackBar.open('Locação finalizada com sucesso!', 'OK');
      this.router.navigate(['/locacoes/gerenciar']);

    } catch (err) {
      this.snackBar.open('Erro ao finalizar.', 'Fechar');
    } finally {
      this.loading.set(false);
    }
  }
}