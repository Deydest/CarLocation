package br.academico.dtos;

import br.academico.models.Usuario;

public record UsuarioResponseDTO(

        Long id,
        String nome,
        String cpf,
        String telefone,
        String role) {

    public UsuarioResponseDTO(Usuario usuario){
        this(usuario.getId(),
                usuario.getNome(),
                usuario.getCpf(),
                usuario.getTelefone(),
                usuario.getRole().name());
    }

}
