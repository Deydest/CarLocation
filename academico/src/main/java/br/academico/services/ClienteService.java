package br.academico.services;

import br.academico.dtos.ClienteRequestDTO;
import br.academico.dtos.ClienteResponseDTO;
import br.academico.models.Cliente;
import br.academico.models.Roles;
import br.academico.models.Usuario;
import br.academico.repositories.ClienteRepository;
import jakarta.persistence.EntityNotFoundException;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class ClienteService {

    private final ClienteRepository clienteRepository;

    private final UsuarioService usuarioService;

    public ClienteService(ClienteRepository clienteRepository,  UsuarioService usuarioService) {
        this.clienteRepository = clienteRepository;
        this.usuarioService = usuarioService;
    }

    @Transactional
    public ClienteResponseDTO createCliente(ClienteRequestDTO clienteRequestDTO) {
        Usuario usuario = usuarioService.criarCredenciais(
                clienteRequestDTO.nome(),
                clienteRequestDTO.cpf(),
                clienteRequestDTO.senha(),
                clienteRequestDTO.telefone(),
                Roles.CLIENTE
        );

        Cliente cliente = new Cliente();
        cliente.setUsuario(usuario);
        Cliente savedCliente = clienteRepository.save(cliente);
        return new ClienteResponseDTO(savedCliente);
    }

    public List<ClienteResponseDTO> getClientes(){
        return clienteRepository.findAll().
                stream()
                .map(ClienteResponseDTO::new)
                .toList();
    }

    public ClienteResponseDTO getClienteById(Long id){
        return new ClienteResponseDTO(clienteRepository.findById(id).orElseThrow(() -> new EntityNotFoundException("Cliente não encontrado")));
    }

    @Transactional
    public ClienteResponseDTO updateCliente(Long id, ClienteRequestDTO clienteRequestDTO) {
        Cliente savedCliente = clienteRepository.findByUsuarioId(id).orElseThrow(() -> new EntityNotFoundException("Cliente inexistente"));

        Usuario usuario = usuarioService.atualizarCredenciais(savedCliente.getUsuario().getId(),
                clienteRequestDTO);

        savedCliente.setUsuario(usuario);
        return new ClienteResponseDTO(savedCliente);
    }

    public ClienteResponseDTO buscarPorCpf(String cpf) {
        Cliente cliente = clienteRepository.findByUsuarioCpf(cpf)
                .orElseThrow(() -> new EntityNotFoundException("Cliente não encontrado para o CPF logado"));

        return new ClienteResponseDTO(cliente);
    }

    @Transactional
    public ClienteResponseDTO atualizarMeusDados(String cpf, ClienteRequestDTO clienteRequestDTO) {
        Cliente savedCliente = clienteRepository.findByUsuarioCpf(cpf).orElseThrow(() -> new EntityNotFoundException("Cliente inexistente"));

        savedCliente.setUsuario(usuarioService.atualizarCredenciais(savedCliente.getUsuario().getId(), clienteRequestDTO));

        return new ClienteResponseDTO(savedCliente);
    }

}
