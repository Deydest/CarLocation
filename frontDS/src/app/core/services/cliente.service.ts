import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { Cliente, ClienteRequest } from '../../domain/cliente.model';

@Injectable({ providedIn: 'root' })
export class ClienteService {
  private http = inject(HttpClient);
  private readonly API_URL = 'http://localhost:8080/api/clientes';

  async criar(dados: ClienteRequest): Promise<void> {
    await firstValueFrom(
      this.http.post<void>(this.API_URL, dados)
    );
  }


  async buscarPorId(id: number): Promise<Cliente> {
    return await firstValueFrom(
      this.http.get<Cliente>(`${this.API_URL}/${id}`)
    );
  }

  async buscarMeusDados(): Promise<Cliente> {
    return await firstValueFrom(
      this.http.get<Cliente>(`${this.API_URL}/me`)
    );
  }


  async atualizar(id: number, dados: Partial<ClienteRequest>): Promise<void> {
    await firstValueFrom(
      this.http.put<void>(`${this.API_URL}/${id}`, dados)
    );
  }
  

}