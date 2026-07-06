package br.academico.services;

import br.academico.dtos.ClienteRequestDTO;
import br.academico.dtos.FuncionarioRequestDTO;
import br.academico.dtos.UsuarioResponseDTO;
import br.academico.models.Roles;
import br.academico.models.Usuario;
import br.academico.repositories.UsuarioRepository;
import jakarta.persistence.EntityNotFoundException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class UsuarioService {

    private final UsuarioRepository usuarioRepository;
    private final PasswordEncoder encoder;

    UsuarioService(UsuarioRepository usuarioRepository, PasswordEncoder encoder) {
        this.usuarioRepository = usuarioRepository;
        this.encoder = encoder;
    }

    public List<UsuarioResponseDTO> getUsuarios(){
        return usuarioRepository.findAll()
                .stream()
                .map(UsuarioResponseDTO::new)
                .toList();
    }

    public Usuario criarCredenciais(String nome, String cpf, String senha, String telefone, Roles role)  {
        if(usuarioRepository.existsByCpf(cpf)){
            System.out.println("login já existe");
        }

        Usuario usuario = new Usuario();
        usuario.setNome(nome);
        usuario.setCpf(cpf);
        usuario.setTelefone(telefone);
        usuario.setPassword(encoder.encode(senha));
        usuario.setRole(role);

        return usuarioRepository.save(usuario);
    }

    public Usuario cadastrarFuncionario(FuncionarioRequestDTO dto){
        return criarCredenciais(dto.nome(), dto.cpf(), dto.senha(), dto.telefone(), Roles.FUNCIONARIO);
    }

    public Usuario atualizarCredenciais(Long id, ClienteRequestDTO dto){
        Usuario savedUser = usuarioRepository.findById(id).orElseThrow(() -> new EntityNotFoundException("Usuário não encontrado"));

        if (dto.telefone() != null && !dto.telefone().isBlank()) {
            savedUser.setTelefone(dto.telefone());
        }

        if (dto.nome() != null && !dto.nome().isBlank()) {
            savedUser.setNome(dto.nome());
        }

        if (dto.senha() != null && !dto.senha().isBlank()) {
            String hashSenha = encoder.encode(dto.senha());
            savedUser.setPassword(hashSenha);
        }

        return usuarioRepository.save(savedUser);
    }

    public Usuario atualizarCredenciais(Long id, FuncionarioRequestDTO dto){
        Usuario savedUser = usuarioRepository.findById(id).orElseThrow(() -> new EntityNotFoundException("Usuário não encontrado"));

        if (dto.telefone() != null && !dto.telefone().isBlank()) {
            savedUser.setTelefone(dto.telefone());
        }

        if (dto.nome() != null && !dto.nome().isBlank()) {
            savedUser.setNome(dto.nome());
        }

        if (dto.senha() != null && !dto.senha().isBlank()) {
            String hashSenha = encoder.encode(dto.senha());
            savedUser.setPassword(hashSenha);
        }

        return usuarioRepository.save(savedUser);
    }

    public UsuarioResponseDTO getUsuarioById(Long id){
        Usuario usuario = usuarioRepository.findById(id).orElseThrow(() -> new EntityNotFoundException("Usuário não encontrado"));

        return new UsuarioResponseDTO(usuario);
    }

}
