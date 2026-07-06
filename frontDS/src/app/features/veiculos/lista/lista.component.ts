import { Component, inject, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { CurrencyPipe, DecimalPipe } from '@angular/common';
import { MatSnackBar } from '@angular/material/snack-bar'; 

import { VeiculoService } from '../../../core/services/veiculo.service';
import { Veiculo } from '../../../domain/veiculo.model';

@Component({
  selector: 'app-lista-veiculos',
  standalone: true,
  imports: [
    MatTableModule, MatButtonModule, MatIconModule,
    MatCardModule, RouterLink, CurrencyPipe, DecimalPipe
  ],
  templateUrl: './lista.component.html',
  styleUrl: './lista.component.scss'
})
export class ListaVeiculosComponent implements OnInit {
  veiculoService = inject(VeiculoService); 
  private snackBar = inject(MatSnackBar); 

  displayedColumns = [
    'descricao', 
    'placa', 
    'quilometragem', 
    'diaria', 
    'situacao', 
    'acoes'
  ];

  ngOnInit() {
    this.veiculoService.listar();
  }

  deletar(veiculo: Veiculo) {
    
    if (veiculo.situacao === 'ALUGADO') {
      this.snackBar.open('ERRO: Não é possível excluir um veículo que está alugado.', 'Fechar', {
          duration: 5000,
          panelClass: ['error-snackbar'] 
      });
      return; 
    }

    if(confirm(`Deseja realmente excluir o veículo ${veiculo.placa}?`)) {
      
      this.veiculoService.excluir(veiculo.id).then(() => {
          this.snackBar.open('Veículo excluído com sucesso.', 'OK', { duration: 3000 });
      }).catch(err => {
          this.snackBar.open('Erro ao excluir veículo.', 'Fechar');
      });
    }
  }
}