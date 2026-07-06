package br.academico.dtos;

import br.academico.models.Cliente;

public record ClienteResponseDTO(
        String nome,
        String cpf,
        String telefone) {

    public ClienteResponseDTO(Cliente cliente){
        this(
                cliente.getUsuario().getNome(),
                cliente.getUsuario().getCpf(),
                cliente.getUsuario().getTelefone()
        );
    }
}
