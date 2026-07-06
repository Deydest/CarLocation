package br.academico.dtos;

import br.academico.models.Situacao;
import br.academico.models.Veiculo;

public record VeiculoResponseDTO(
        Long id,
        String descricao,
        String placa,
        String foto,
        Double valorDiaria,
        String situacao,
        Long quilometragem) {

    public VeiculoResponseDTO(Veiculo veiculo){
        this(veiculo.getId(),
                veiculo.getDescricao(),
                veiculo.getPlaca(),
                veiculo.getFoto(),
                veiculo.getValorDiaria(),
                veiculo.getSituacao().name(),
                veiculo.getQuilometragem()
        );
    }
}
