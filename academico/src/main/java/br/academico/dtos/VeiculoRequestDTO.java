package br.academico.dtos;

import br.academico.models.Situacao;

public record VeiculoRequestDTO(String descricao, String placa, String foto, Double valorDiaria, Situacao situacao, Long quilometragem) {
}