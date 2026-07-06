import { Injectable, signal, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { Locacao, LocacaoRequest, FinalizarLocacaoRequest } from '../../domain/locacao.model';

@Injectable({ providedIn: 'root' })
export class LocacaoService {
  private http = inject(HttpClient);
  private readonly API_URL = 'http://localhost:8080/api/locacoes';

  
  minhasLocacoes = signal<Locacao[]>([]); 
  todasLocacoes = signal<Locacao[]>([]);  


  async listarMinhas(): Promise<void> {
    const dados = await firstValueFrom(
      this.http.get<Locacao[]>(`${this.API_URL}/minhas`)
    );
    this.minhasLocacoes.set(dados);
  }


  async listarTodas(): Promise<void> {
    const dados = await firstValueFrom(
      this.http.get<Locacao[]>(this.API_URL)
    );
    this.todasLocacoes.set(dados);
  }


  async buscarPorId(id: number): Promise<Locacao> {
    return await firstValueFrom(
      this.http.get<Locacao>(`${this.API_URL}/${id}`)
    );
  }


  async criar(dados: LocacaoRequest): Promise<void> {
    await firstValueFrom(
      this.http.post<void>(this.API_URL, dados)
    );

  }

  async finalizar(id: number, dados: FinalizarLocacaoRequest): Promise<void> {
    await firstValueFrom(
      this.http.put(`${this.API_URL}/${id}/finalizar`, dados)
    );

    await this.listarTodas();
  }

  calcularPrevia(valorDiaria: number, dataRetirada: Date | null, dataDevolucao: Date | null): number {
    if (!valorDiaria || !dataRetirada || !dataDevolucao) {
      return 0;
    }


    if (dataDevolucao <= dataRetirada) {
      return 0;
    }


    const diffTime = Math.abs(dataDevolucao.getTime() - dataRetirada.getTime());

    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));


    const diasCobrados = diffDays === 0 ? 1 : diffDays;

    return diasCobrados * valorDiaria;
  }
}
