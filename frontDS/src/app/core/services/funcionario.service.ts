import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { Funcionario, FuncionarioRequest } from '../../domain/funcionario.model';

@Injectable({ providedIn: 'root' })
export class FuncionarioService {
  private http = inject(HttpClient);
  private readonly API_URL = 'http://localhost:8080/api/funcionarios';

  async criar(dados: FuncionarioRequest): Promise<void> {
    await firstValueFrom(
      this.http.post<void>(this.API_URL, dados)
    );
  }


  async buscarPorId(id: number): Promise<Funcionario> {
    return await firstValueFrom(
      this.http.get<Funcionario>(`${this.API_URL}/${id}`)
    );
  }

  async buscarMeusDados(): Promise<Funcionario> {
    return await firstValueFrom(
      this.http.get<Funcionario>(`${this.API_URL}/me`)
    );
  }


  async atualizar(id: number, dados: Partial<FuncionarioRequest>): Promise<void> {
    await firstValueFrom(
      this.http.put<void>(`${this.API_URL}/${id}`, dados)
    );
  }
  

}