package br.academico.repositories;

import br.academico.models.Locacao;
import br.academico.models.Usuario;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface LocacaoRepository extends JpaRepository<Locacao,Long> {
    List<Locacao> findAllByClienteUsuarioCpf(String cpf);
}
