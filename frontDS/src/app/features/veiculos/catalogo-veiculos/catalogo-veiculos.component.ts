import { Component, inject, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { VeiculoService } from '../../../core/services/veiculo.service';
import { AuthService } from '../../../core/auth/auth.service';
import { Veiculo } from '../../../domain/veiculo.model';

@Component({
  selector: 'app-catalogo-veiculos',
  standalone: true,
  imports: [
    CommonModule, MatCardModule, MatButtonModule, MatIconModule,
    RouterLink, CurrencyPipe
  ],
  templateUrl: './catalogo-veiculos.component.html',
  styleUrl: './catalogo-veiculos.component.scss'
})
export class CatalogoVeiculosComponent implements OnInit {
  private veiculoService = inject(VeiculoService);
  public authService = inject(AuthService); 

  veiculosDisponiveis = signal<Veiculo[]>([]);

  ngOnInit() {
    this.carregarVeiculos();
  }

  async carregarVeiculos() {
    await this.veiculoService.listar();

    const todos = this.veiculoService.veiculos();
    const disponiveis = todos.filter(v => v.situacao === 'DISPONIVEL');
    this.veiculosDisponiveis.set(disponiveis);
  }
}
