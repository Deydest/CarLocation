package br.academico.controllers;

import br.academico.dtos.ClienteRequestDTO;
import br.academico.dtos.ClienteResponseDTO;
import br.academico.dtos.FuncionarioRequestDTO;
import br.academico.dtos.FuncionarioResponseDTO;

import br.academico.services.FuncionarioService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/funcionarios")
@CrossOrigin(origins = "http://localhost:4200")
public class FuncionarioController {

    private final FuncionarioService funcionarioService;

    public FuncionarioController(FuncionarioService funcionarioService) {
        this.funcionarioService = funcionarioService;
    }

    @PostMapping("")
    public ResponseEntity<FuncionarioResponseDTO> createFuncionario(@RequestBody @Valid FuncionarioRequestDTO request) {
        FuncionarioResponseDTO response = funcionarioService.createFuncionario(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    @GetMapping("")
    public ResponseEntity<List<FuncionarioResponseDTO>> getFuncionarios() {
        List<FuncionarioResponseDTO> responseList = funcionarioService.getFuncionarios();
        return ResponseEntity.status(HttpStatus.OK).body(responseList);
    }

    @GetMapping("/{id}")
    public ResponseEntity<FuncionarioResponseDTO> getFuncionarioById(@PathVariable(value = "id") Long id){
        FuncionarioResponseDTO response = funcionarioService.getFuncionarioById(id);
        return ResponseEntity.status(HttpStatus.OK).body(response);
    }

    @GetMapping("/me")
    public ResponseEntity<FuncionarioResponseDTO> getMeusDados(Authentication authentication) {
        String cpfLogado = authentication.getName();
        return ResponseEntity.ok(funcionarioService.buscarPorCpf(cpfLogado));
    }

    @PutMapping("/me")
    public ResponseEntity<FuncionarioResponseDTO> updateMeusDados(@RequestBody @Valid FuncionarioRequestDTO request, Authentication authentication) {
        String cpfLogado = authentication.getName();
        FuncionarioResponseDTO response = funcionarioService.atualizarMeusDados(cpfLogado, request);
        return ResponseEntity.status(HttpStatus.OK).body(response);

    }

    @PutMapping("/{id}")
    public ResponseEntity<FuncionarioResponseDTO> updateFuncionario(@PathVariable(value = "id") Long id, @RequestBody @Valid FuncionarioRequestDTO request) {
        FuncionarioResponseDTO response = funcionarioService.updateFuncionario(id, request);
        return ResponseEntity.status(HttpStatus.OK).body(response);
    }

}
