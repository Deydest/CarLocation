package br.academico.dtos;

public record FuncionarioRequestDTO(
        String nome,
        String cpf,
        String senha,
        String telefone) {
}
