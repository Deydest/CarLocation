package br.academico.dtos;

import java.util.Date;

public record LocacaoRequestDTO(Date dataRetirada, Long clienteId, Long veiculoId, Double valorTotal, String observacao, Long cupomId) {
}
