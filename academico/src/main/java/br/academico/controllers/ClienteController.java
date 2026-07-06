package br.academico.controllers;

import br.academico.dtos.ClienteRequestDTO;
import br.academico.dtos.ClienteResponseDTO;
import br.academico.services.ClienteService;
import jakarta.validation.Valid;
import org.apache.coyote.Response;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/clientes")
@CrossOrigin(origins = "http://localhost:4200")
public class ClienteController {

    private final ClienteService clienteService;

    public ClienteController(ClienteService clienteService) {
        this.clienteService = clienteService;
    }

    @PostMapping("")
    public ResponseEntity<ClienteResponseDTO> createCliente(@RequestBody @Valid ClienteRequestDTO request) {
        ClienteResponseDTO response = clienteService.createCliente(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    @GetMapping("")
    public ResponseEntity<List<ClienteResponseDTO>> getClientes() {
        List<ClienteResponseDTO> responseList = clienteService.getClientes();
        return ResponseEntity.status(HttpStatus.OK).body(responseList);
    }

    @GetMapping("/{id}")
    public ResponseEntity<ClienteResponseDTO> getClienteById(@PathVariable(value = "id") Long id){
        ClienteResponseDTO response = clienteService.getClienteById(id);
        return ResponseEntity.status(HttpStatus.OK).body(response);
    }

    @PutMapping("/{id}")
    public ResponseEntity<ClienteResponseDTO> updateCliente(@PathVariable(value = "id") Long id, @RequestBody @Valid ClienteRequestDTO request) {
        ClienteResponseDTO response = clienteService.updateCliente(id, request);
        return ResponseEntity.status(HttpStatus.OK).body(response);
    }

    @GetMapping("/me")
    public ResponseEntity<ClienteResponseDTO> getMeusDados(Authentication authentication) {
        String cpfLogado = authentication.getName();
        ClienteResponseDTO response = clienteService.buscarPorCpf(cpfLogado);

        return ResponseEntity.ok(response);
    }

    @PutMapping("/me")
    public ResponseEntity<ClienteResponseDTO> updateMeusDados(@RequestBody @Valid ClienteRequestDTO request, Authentication authentication) {
        String cpfLogado = authentication.getName();
        ClienteResponseDTO response = clienteService.atualizarMeusDados(cpfLogado, request);
        return ResponseEntity.status(HttpStatus.OK).body(response);

    }

}
