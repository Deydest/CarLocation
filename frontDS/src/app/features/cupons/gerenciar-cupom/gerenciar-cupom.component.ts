import { Component, inject, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DatePipe, CommonModule } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar } from '@angular/material/snack-bar';

import { CupomService } from '../../../core/services/cupom.service';
import { MatDatepickerModule } from '@angular/material/datepicker';

@Component({
  selector: 'app-lista-cupons',
  standalone: true,
  imports: [
    CommonModule, 
    MatTableModule, 
    MatCardModule, 
    MatButtonModule, 
    MatIconModule, 
    RouterLink, 
    DatePipe,
    MatDatepickerModule
    
  ],
  templateUrl: './gerenciar-cupom.component.html',
  styleUrl: './gerenciar-cupom.component.scss'
})
export class ListaCuponsComponent implements OnInit {
  cupomService = inject(CupomService);
  private snackBar = inject(MatSnackBar);

  displayedColumns = ['descricao', 'codigo', 'desconto', 'validade', 'acoes'];

  ngOnInit() {
    this.cupomService.listarTodos();
  }

  deletar(id: number) {
    if(confirm('Deseja realmente excluir este cupom? Esta ação é irreversível.')) {
      this.cupomService.excluir(id).then(() => {
        this.snackBar.open('Cupom excluído com sucesso!', 'OK', { duration: 3000 });
      }).catch(() => {
        this.snackBar.open('Erro ao excluir cupom.', 'Fechar');
      });
    }
  }


}