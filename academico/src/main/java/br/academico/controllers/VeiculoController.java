package br.academico.controllers;

import br.academico.dtos.VeiculoRequestDTO;
import br.academico.dtos.VeiculoResponseDTO;
import br.academico.services.VeiculoService;
import jakarta.validation.Valid;
import org.apache.coyote.Response;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/veiculos")
@CrossOrigin(origins = "http://localhost:4200")
public class VeiculoController {

    private final VeiculoService veiculoService;

    public VeiculoController(VeiculoService veiculoService) {
        this.veiculoService = veiculoService;
    }

    @PostMapping("")
    public ResponseEntity<VeiculoResponseDTO> createVeiculo (@RequestBody @Valid VeiculoRequestDTO request) {
        VeiculoResponseDTO response = veiculoService.createVeiculo(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    @GetMapping("")
    public ResponseEntity<List<VeiculoResponseDTO>> getVeiculos() {
        List<VeiculoResponseDTO> responseList = veiculoService.getVeiculos();
        return ResponseEntity.status(HttpStatus.OK).body(responseList);
    }

    @GetMapping("/{id}")
    public ResponseEntity<VeiculoResponseDTO> getVeiculoById(@PathVariable Long id) {
        VeiculoResponseDTO response = veiculoService.getVeiculoById(id);
        return ResponseEntity.status(HttpStatus.OK).body(response);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteVeiculo(@PathVariable Long id){
        boolean deleted = veiculoService.deleteVeiculo(id);
        if(!deleted){
            return ResponseEntity.notFound().build();
        }

        return ResponseEntity.noContent().build();
    }

    @PutMapping("/{id}")
    public ResponseEntity<VeiculoResponseDTO> updateVeiculo(@PathVariable Long id, @RequestBody @Valid VeiculoRequestDTO request) {
        VeiculoResponseDTO response = veiculoService.updateVeiculo(id, request);
        return ResponseEntity.status(HttpStatus.OK).body(response);
    }
}
