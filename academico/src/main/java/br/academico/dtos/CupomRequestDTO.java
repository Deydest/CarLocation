package br.academico.dtos;

import java.util.Date;

public record CupomRequestDTO(String descricao, String codigo, Long desconto, Date dataValidade) {
}
