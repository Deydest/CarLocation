import { Veiculo } from './veiculo.model';
import { Cliente } from './cliente.model';
import { Cupom } from './cupom.model';

export interface Locacao {
  id: number;
  dataRetirada: string; 
  dataEntrega: string | null; 
  valorTotal: number | null;  
  observacao?: string;
  veiculo: Veiculo;
  cliente?: Cliente;
  cupom?: Cupom;
}


export interface LocacaoRequest {
    veiculoId: number;
    dataRetirada: string;
    

    observacao?: string | null; 
    cupomId?: number | null;      
    
}

export interface FinalizarLocacaoRequest {
    dataEntrega: string;
    observacao: string; 
    quilometragem: number; 
}
