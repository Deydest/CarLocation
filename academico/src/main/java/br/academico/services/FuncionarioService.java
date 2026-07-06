package br.academico.services;


import br.academico.dtos.ClienteRequestDTO;
import br.academico.dtos.ClienteResponseDTO;
import br.academico.dtos.FuncionarioRequestDTO;
import br.academico.dtos.FuncionarioResponseDTO;
import br.academico.models.Cliente;
import br.academico.models.Funcionario;
import br.academico.models.Usuario;
import br.academico.repositories.FuncionarioRepository;
import jakarta.persistence.EntityNotFoundException;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class FuncionarioService {

    private final FuncionarioRepository funcionarioRepository;
    private final UsuarioService usuarioService;

    public FuncionarioService(FuncionarioRepository funcionarioRepository, UsuarioService usuarioService) {
        this.funcionarioRepository = funcionarioRepository;
        this.usuarioService =  usuarioService;

    }

    public FuncionarioResponseDTO createFuncionario(FuncionarioRequestDTO dto) {
        Usuario usuario = usuarioService.cadastrarFuncionario(dto);

        Funcionario funcionario = new Funcionario();
        funcionario.setUsuario(usuario);
        return new  FuncionarioResponseDTO(funcionarioRepository.save(funcionario));
    }

    public List<FuncionarioResponseDTO> getFuncionarios() {
        return funcionarioRepository.findAll()
                .stream()
                .map(FuncionarioResponseDTO::new)
                .toList();
    }

    public FuncionarioResponseDTO getFuncionarioById(Long id) {
        return new FuncionarioResponseDTO(funcionarioRepository.findById(id).orElseThrow(() ->  new EntityNotFoundException("Funcionario inexistente")));
    }

    public FuncionarioResponseDTO buscarPorCpf(String cpf) {
        Funcionario funcionario = funcionarioRepository.findByUsuarioCpf(cpf)
                .orElseThrow(() -> new EntityNotFoundException("Funcionário não encontrado"));

        return new FuncionarioResponseDTO(funcionario);
    }

    public FuncionarioResponseDTO atualizarMeusDados(String cpf, FuncionarioRequestDTO request) {
        Funcionario savedFuncionario = funcionarioRepository.findByUsuarioCpf(cpf).orElseThrow(() -> new EntityNotFoundException("Funcionário inexistente"));

        savedFuncionario.setUsuario(usuarioService.atualizarCredenciais(savedFuncionario.getUsuario().getId(), request));

        return new FuncionarioResponseDTO(savedFuncionario);
    }

    public FuncionarioResponseDTO updateFuncionario(Long id, FuncionarioRequestDTO request) {
        Funcionario savedFuncionario = funcionarioRepository.findByUsuarioId(id).orElseThrow(() -> new EntityNotFoundException("Funcionário inexistente"));

        savedFuncionario.setUsuario(usuarioService.atualizarCredenciais(savedFuncionario.getUsuario().getId(), request));

        return new FuncionarioResponseDTO(savedFuncionario);
    }
}
