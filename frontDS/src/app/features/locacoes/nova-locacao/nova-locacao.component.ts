import { Component, inject, OnInit, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { CommonModule, CurrencyPipe } from '@angular/common'; 
import { MatCardModule } from '@angular/material/card';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar } from '@angular/material/snack-bar';

import { VeiculoService } from '../../../core/services/veiculo.service';
import { LocacaoService } from '../../../core/services/locacao.service';
import { Veiculo } from '../../../domain/veiculo.model';

@Component({
  selector: 'app-nova-locacao',
  standalone: true,
  imports: [
    CommonModule, 
    ReactiveFormsModule, MatCardModule, MatInputModule, MatSelectModule,
    MatButtonModule, MatDatepickerModule, MatNativeDateModule, MatIconModule,
    RouterLink, CurrencyPipe
  ],
  templateUrl: './nova-locacao.component.html',
  styleUrl: './nova-locacao.component.scss'
})
export class NovaLocacaoComponent implements OnInit {
  private fb = inject(FormBuilder);
  private veiculoService = inject(VeiculoService);
  private locacaoService = inject(LocacaoService);
  private router = inject(Router);
  private snackBar = inject(MatSnackBar);

  loading = signal(false);
  veiculosDisponiveis = signal<Veiculo[]>([]);


  veiculoSelecionado = signal<Veiculo | null>(null);

  minDate = new Date();

  form = this.fb.group({
    veiculoId: [null as number | null, Validators.required],
    dataRetirada: [null as Date | null, Validators.required]
  });

  ngOnInit() {
    this.carregarVeiculos();

 
    this.form.controls['veiculoId'].valueChanges.subscribe(id => {
      const veiculo = this.veiculosDisponiveis().find(v => v.id === id);
      this.veiculoSelecionado.set(veiculo || null);
    });
  }

  async carregarVeiculos() {
    await this.veiculoService.listar();
    const disponiveis = this.veiculoService.veiculos()
        .filter(v => v.situacao === 'DISPONIVEL');
    this.veiculosDisponiveis.set(disponiveis);
  }

  async onSubmit() {
    if (this.form.invalid) return;
    this.loading.set(true);

    try {
      const values = this.form.getRawValue();
      const payload = {
        veiculoId: values.veiculoId!,
        dataRetirada: values.dataRetirada!.toISOString().slice(0, 19),
        dataEntrega: null,
        observacao: null
      };

      await this.locacaoService.criar(payload);
      this.snackBar.open('Reserva realizada com sucesso!', 'OK', { duration: 4000 });
      this.router.navigate(['/locacoes/minhas']);
    } catch (err) {
      this.snackBar.open('Erro ao realizar reserva.', 'Fechar');
    } finally {
      this.loading.set(false);
    }
  }
}
