export interface Cupom {
    id: number;
    codigo: string;
    desconto: number; 
    dataValidade: string; 
    descricao: string;
}



export type CupomRequest = Omit<Cupom, 'id' | 'ativo'>;