package br.academico.dtos;

public record LoginResponseDTO(String token, String nome, String role, String cpf) {
}
