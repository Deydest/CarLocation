package br.academico.controllers;

import br.academico.dtos.CupomRequestDTO;
import br.academico.dtos.CupomResponseDTO;
import br.academico.services.CupomService;
import jakarta.validation.Valid;
import org.apache.coyote.Response;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/cupons")
@CrossOrigin(origins = "http://localhost:4200")
public class CupomController {

    private final CupomService cupomService;

    public CupomController(CupomService clienteService) {
        this.cupomService = clienteService;
    }

    @PostMapping("")
    public ResponseEntity<CupomResponseDTO> createCupom(@RequestBody @Valid CupomRequestDTO request) {
        CupomResponseDTO response = cupomService.createCupom(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    @GetMapping("")
    public ResponseEntity<List<CupomResponseDTO>> getCupoms() {
        List<CupomResponseDTO> responseList = cupomService.getCupons();
        return ResponseEntity.status(HttpStatus.OK).body(responseList);
    }

    @GetMapping("/{id}")
    public ResponseEntity<CupomResponseDTO> getCupomById(@PathVariable(value = "id") Long id){
        CupomResponseDTO response = cupomService.getCupomById(id);
        return ResponseEntity.status(HttpStatus.OK).body(response);
    }

    @PutMapping("/{id}")
    public ResponseEntity<CupomResponseDTO> updateCupom(@PathVariable(value = "id") Long id, @RequestBody @Valid CupomRequestDTO request) {
        CupomResponseDTO response = cupomService.updateCupom(id, request);
        return ResponseEntity.status(HttpStatus.OK).body(response);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteCupom(@PathVariable Long id){
        boolean deleted = cupomService.deleteCupom(id);
        if(!deleted){
            return ResponseEntity.notFound().build();
        }

        return ResponseEntity.noContent().build();
    }

    @GetMapping("/validar/{codigo}")
    public ResponseEntity<CupomResponseDTO> validateCupom(@PathVariable String codigo){
        CupomResponseDTO cupom = cupomService.validateCupom(codigo);
        return ResponseEntity.status(HttpStatus.OK).body(cupom);
    }

}
