// src/app/services/cupom.service.ts

import { Injectable, signal, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { Cupom, CupomRequest } from '../../domain/cupom.model';

@Injectable({ providedIn: 'root' })
export class CupomService {
    private http = inject(HttpClient);
    private readonly API_URL = 'http://localhost:8080/api/cupons';

    
    cupons = signal<Cupom[]>([]); 




    async listarTodos(): Promise<void> {
        const data = await firstValueFrom(
            this.http.get<Cupom[]>(this.API_URL)
        );
        this.cupons.set(data);
    }

    async criar(dados: CupomRequest): Promise<void> {
        await firstValueFrom(
            this.http.post<Cupom>(this.API_URL, dados)
        );
        
        
    }

    async validar(codigo: string): Promise<Cupom> {
        // GET /api/cupons/validar/{codigo}
        const endpoint = `${this.API_URL}/validar/${codigo}`;
        
        try {
            
            const cupom = await firstValueFrom(
                this.http.get<Cupom>(endpoint)
            );
            return cupom; 
            
        } catch (error) {
            
            throw new Error("Código de cupom inválido, expirado ou não encontrado.");
        }
    }

    async buscarPorId(id: number): Promise<Cupom> {
      return await firstValueFrom(
        this.http.get<Cupom>(`${this.API_URL}/${id}`)
        );
    }

    async atualizar(id: number, dados: CupomRequest): Promise<void> {
        console.log(dados.desconto);
        await firstValueFrom(
          this.http.put(`${this.API_URL}/${id}`, dados)
        );
        
    }

    async excluir(id: number): Promise<void> {
        await firstValueFrom(
            this.http.delete<void>(`${this.API_URL}/${id}`)
        );
        this.cupons.update(lista => lista.filter(c => c.id !== id));
    }
}