export type SituacaoVeiculo = 'DISPONIVEL' | 'ALUGADO';

export interface Veiculo {
  id: number;
  descricao: string;
  placa: string;
  foto: string;
  valorDiaria: number;
  situacao: SituacaoVeiculo;
  quilometragem: number;
}


export type VeiculoRequest = Omit<Veiculo, 'id'>;
