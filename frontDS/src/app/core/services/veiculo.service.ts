import { Injectable, signal, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { Veiculo, VeiculoRequest } from '../../domain/veiculo.model';

@Injectable({ providedIn: 'root' })
export class VeiculoService {
  private http = inject(HttpClient);
  private readonly API_URL = 'http://localhost:8080/api/veiculos';


  private readonly UPLOAD_URL = 'http://localhost:8080/api/storage/upload';


  veiculos = signal<Veiculo[]>([]);


  async listar(): Promise<void> {
    const data = await firstValueFrom(
      this.http.get<Veiculo[]>(this.API_URL)
    );
    this.veiculos.set(data);
  }

  async buscarPorId(id: number): Promise<Veiculo> {
  return await firstValueFrom(
    this.http.get<Veiculo>(`${this.API_URL}/${id}`)
    );
  }


  async criar(dados: VeiculoRequest): Promise<void> {
    await firstValueFrom(
      this.http.post<Veiculo>(this.API_URL, dados)
    );

    await this.listar();
  }


  async atualizar(id: number, dados: VeiculoRequest): Promise<void> {
    await firstValueFrom(
      this.http.put(`${this.API_URL}/${id}`, dados)
    );
    await this.listar();
  }


  async excluir(id: number): Promise<void> {
    await firstValueFrom(
      this.http.delete(`${this.API_URL}/${id}`)
    );

    this.veiculos.update(lista => lista.filter(v => v.id !== id));
  }


  async uploadImagem(arquivo: File): Promise<string> {
    const formData = new FormData();
    formData.append('file', arquivo);

    const response = await firstValueFrom(
      this.http.post<{ path: string }>(this.UPLOAD_URL, formData)
    );

    return response.path;
  }
}
