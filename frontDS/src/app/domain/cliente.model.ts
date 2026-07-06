import { Usuario } from "./usuario.model";

export interface Cliente{
  id:number;
  usuario: Usuario;
}

export interface ClienteRequest {
  nome: string;
  cpf: string;
  telefone: string;
  senha?: string; 
}
