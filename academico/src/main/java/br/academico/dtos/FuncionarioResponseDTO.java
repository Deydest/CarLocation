package br.academico.dtos;


import br.academico.models.Funcionario;

public record FuncionarioResponseDTO(
        String nome,
        String cpf,
        String telefone) {

    public FuncionarioResponseDTO(Funcionario funcionario){
        this(
                funcionario.getUsuario().getNome(),
                funcionario.getUsuario().getCpf(),
                funcionario.getUsuario().getTelefone()
        );
    }
}
