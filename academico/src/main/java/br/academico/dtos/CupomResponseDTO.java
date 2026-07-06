package br.academico.dtos;

import br.academico.models.Cupom;

import java.util.Date;

public record CupomResponseDTO(Long id, String descricao, String codigo, Long desconto, Date dataValidade) {

    public CupomResponseDTO(Cupom cupom){
        this(cupom.getId(),
                cupom.getDescricao(),
                cupom.getCodigo(),
                cupom.getDesconto(),
                cupom.getDataValidade());
    }
}