package br.academico.dtos;

import java.util.Date;

public record LocacaoFinalizacaoRequestDTO(Date dataEntrega, String observacao, Double valorTotal, Long quilometragem) {

}
