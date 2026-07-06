package br.academico.controllers;

import br.academico.dtos.AuthenticationDTO;
import br.academico.dtos.ClienteRequestDTO;
import br.academico.dtos.ClienteResponseDTO;
import br.academico.dtos.LoginResponseDTO;
import br.academico.models.Usuario;
import br.academico.repositories.UsuarioRepository;
import br.academico.security.TokenService;
import br.academico.services.ClienteService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "http://localhost:4200")
public class AuthenticationController {

    private final AuthenticationManager authenticationManager;
    private final UsuarioRepository usuarioRepository;
    private final ClienteService clienteService;
    private final TokenService tokenService;

    public AuthenticationController(AuthenticationManager authenticationManager, UsuarioRepository usuarioRepository, ClienteService clienteService, TokenService tokenService) {
        this.authenticationManager = authenticationManager;
        this.usuarioRepository = usuarioRepository;
        this.clienteService = clienteService;
        this.tokenService = tokenService;
    }

    @PostMapping("/login")
    public ResponseEntity login(@RequestBody @Valid AuthenticationDTO data){
        var usernamePassword = new UsernamePasswordAuthenticationToken(data.login(), data.senha());
        var auth = this.authenticationManager.authenticate(usernamePassword);
        Usuario usuario = (Usuario) auth.getPrincipal();
        var token = tokenService.generateToken(usuario);

        return ResponseEntity.ok(new LoginResponseDTO(token,
                usuario.getNome(),
                usuario.getRole().getRole(),
                usuario.getCpf()));
    }

    @PostMapping("/register")
    public ResponseEntity register(@RequestBody @Valid ClienteRequestDTO data){
        if(this.usuarioRepository.findByCpf(data.cpf()) != null){
            return ResponseEntity.badRequest().build();
        }else{
            ClienteResponseDTO response = clienteService.createCliente(data);
            return ResponseEntity.status(HttpStatus.CREATED).body(response);
        }
    }

}
