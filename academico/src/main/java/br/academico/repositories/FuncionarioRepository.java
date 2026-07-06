package br.academico.repositories;


import br.academico.models.Funcionario;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface FuncionarioRepository extends JpaRepository<Funcionario,Long> {
    Optional<Funcionario> findByUsuarioCpf(String nome);

    Optional<Funcionario> findByUsuarioId(Long usuarioId);
}
