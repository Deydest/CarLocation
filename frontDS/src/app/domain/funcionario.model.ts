import { Usuario } from './usuario.model';

export interface Funcionario {
  id: number;
  usuario: Usuario; 
}

export interface FuncionarioRequest {
  nome: string;
  cpf: string;
  telefone: string;
  senha?: string; 
}