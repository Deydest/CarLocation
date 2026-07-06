export type UserRole = 'FUNCIONARIO' | 'CLIENTE';

export interface Usuario {
  id: number; 
  nome: string;
  cpf: string;
  telefone: string;
  role: UserRole;
}
