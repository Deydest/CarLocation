import { Component, inject, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common'; // Para ngClass e TitleCasePipe
import { MatTableModule } from '@angular/material/table';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { UsuarioService } from '../../../core/services/usuario.service';
import { CpfMaskPipe } from '../../../shared/pipes/cpf-mask-pipe';

@Component({
  selector: 'app-lista-usuarios',
  standalone: true,
  imports: [
    CommonModule,
    MatTableModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    RouterLink,
    CpfMaskPipe 
  ],
  templateUrl: './list-usuarios.component.html',
  styleUrl: './list-usuarios.component.scss'
})
export class ListaUsuariosComponent implements OnInit {
  usuarioService = inject(UsuarioService);
  

  displayedColumns = ['nome', 'cpf', 'telefone', 'perfil', 'acoes']; 

  ngOnInit() {
    this.usuarioService.listarTodos();
  }
}
