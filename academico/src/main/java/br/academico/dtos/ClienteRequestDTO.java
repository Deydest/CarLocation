package br.academico.dtos;

public record ClienteRequestDTO(
        String nome,
        String cpf,
        String telefone,
        String senha) {
}
