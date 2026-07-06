import { Component, inject, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DatePipe, CurrencyPipe, CommonModule } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips'; 
import { LocacaoService } from '../../../core/services/locacao.service';

@Component({
  selector: 'app-minhas-locacoes',
  standalone: true,
  imports: [
    CommonModule,
    MatTableModule, MatCardModule, MatButtonModule, MatIconModule, MatChipsModule,
    RouterLink, DatePipe, CurrencyPipe
  ],
  templateUrl: './minhas-locacoes.component.html',
  styleUrl: './minhas-locacoes.component.scss'
})
export class MinhasLocacoesComponent implements OnInit {
  locacaoService = inject(LocacaoService); 


  displayedColumns = ['veiculo', 'retirada', 'entrega', 'valor', 'status'];

  ngOnInit() {
    this.locacaoService.listarMinhas();
  }
}
