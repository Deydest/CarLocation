package br.academico.controllers;


import br.academico.dtos.ClienteRequestDTO;
import br.academico.dtos.ClienteResponseDTO;
import br.academico.dtos.UsuarioResponseDTO;
import br.academico.dtos.UsuarioResponseDTO;
import br.academico.services.UsuarioService;
import br.academico.services.UsuarioService;
import jakarta.validation.Valid;
import org.apache.coyote.Response;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/usuarios")
@CrossOrigin(origins = "http://localhost:4200")
public class UsuarioController {

    private final UsuarioService usuarioService;

    public UsuarioController(UsuarioService UsuarioService) {
        this.usuarioService = UsuarioService;
    }

    @GetMapping("")
    public ResponseEntity<List<UsuarioResponseDTO>> listUsuarios() {
        List<UsuarioResponseDTO> listResponse = usuarioService.getUsuarios();
        return ResponseEntity.status(HttpStatus.CREATED).body(listResponse);
    }

    @GetMapping("/{id}")
    public ResponseEntity<UsuarioResponseDTO> getUsuarioById(@PathVariable(value = "id") Long id){
        UsuarioResponseDTO response = usuarioService.getUsuarioById(id);
        return ResponseEntity.status(HttpStatus.OK).body(response);
    }

}
