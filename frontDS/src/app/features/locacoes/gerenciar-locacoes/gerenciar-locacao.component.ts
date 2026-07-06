import { LocacaoService } from './../../../core/services/locacao.service';
import { Component, inject, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DatePipe, CommonModule } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { CpfMaskPipe } from '../../../shared/pipes/cpf-mask-pipe';


@Component({
  selector: 'app-gerenciar-locacoes',
  standalone: true,
  imports: [
    CommonModule,
    MatTableModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    RouterLink,
    DatePipe,
    CpfMaskPipe
  ],
  templateUrl: './gerenciar-locacao.component.html',
  styleUrl: './gerenciar-locacao.component.scss'
})
export class GerenciarLocacoesComponent implements OnInit {
  locacaoService = inject(LocacaoService);


  displayedColumns = ['id', 'cliente', 'veiculo', 'retirada', 'dataEntrega', 'status', 'acoes'];

  ngOnInit() {
    this.carregarLocacoesEmAberto();
  }

  async carregarLocacoesEmAberto() {
    await this.locacaoService.listarTodas();
    
  
    
  }
}
