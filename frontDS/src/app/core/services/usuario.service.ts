import { Injectable, signal, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { Usuario } from '../../domain/usuario.model';

@Injectable({ providedIn: 'root' })
export class UsuarioService {
  private http = inject(HttpClient);
  private readonly API_URL = 'http://localhost:8080/api/usuarios';


  usuarios = signal<Usuario[]>([]);

  async listarTodos(): Promise<void> {
    const dados = await firstValueFrom(
      this.http.get<Usuario[]>(this.API_URL)
    );
    this.usuarios.set(dados);
  }

  async buscarPorId(id: number): Promise<Usuario> {
      return await firstValueFrom(
        this.http.get<Usuario>(`${this.API_URL}/${id}`)
      );
    }
}
