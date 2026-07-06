package br.academico.controllers;


import br.academico.dtos.LocacaoFinalizacaoRequestDTO;
import br.academico.dtos.LocacaoRequestDTO;
import br.academico.dtos.LocacaoResponseDTO;
import br.academico.services.LocacaoService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/locacoes")
@CrossOrigin(origins = "http://localhost:4200")
public class LocacaoController {

    private final LocacaoService locacaoService;

    LocacaoController(LocacaoService locacaoService) {
        this.locacaoService = locacaoService;
    }

    @PostMapping("")
    public ResponseEntity<LocacaoResponseDTO> createLocacao(@RequestBody @Valid LocacaoRequestDTO request, Authentication authentication) {
        String cpfLogado = authentication.getName();
        LocacaoResponseDTO response = locacaoService.createLocacao(request, cpfLogado);
        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    @GetMapping("")
    public ResponseEntity<List<LocacaoResponseDTO>> getAllLocacoes() {
        List<LocacaoResponseDTO> responseList = locacaoService.getLocacoes();
        return ResponseEntity.status(HttpStatus.OK).body(responseList);
    }

    @GetMapping("/{id}")
    public ResponseEntity<LocacaoResponseDTO> getLocacaoById(@PathVariable(value = "id") Long id) {
        LocacaoResponseDTO response = locacaoService.getLocacaoById(id);
        return ResponseEntity.status(HttpStatus.OK).body(response);
    }

    @GetMapping("/minhas")
    public ResponseEntity<List<LocacaoResponseDTO>> getMinhasLocacoes(Authentication authentication) {
        String cpfLogado = authentication.getName();

        List<LocacaoResponseDTO> locacoes = locacaoService.getLocacoesByCpf(cpfLogado);

        return ResponseEntity.ok(locacoes);
    }

    @PutMapping("{id}/finalizar")
    public ResponseEntity<LocacaoResponseDTO> finalizarLocacao(@PathVariable(value = "id") Long id, @RequestBody @Valid LocacaoFinalizacaoRequestDTO request) {
        LocacaoResponseDTO response = locacaoService.finalizarLocacao(id, request);
        return ResponseEntity.status(HttpStatus.OK).body(response);
    }
}
