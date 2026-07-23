package br.academico.config;


import br.academico.models.Funcionario;
import br.academico.models.Roles;
import br.academico.models.Usuario;
import br.academico.repositories.FuncionarioRepository;
import br.academico.repositories.UsuarioRepository;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

@Configuration
public class AdminUserInitializer {


    @Value("${admin.default.password:}")
    private String adminPassword;

    @Bean
    public CommandLineRunner initializeAdmin(UsuarioRepository usuarioRepository, PasswordEncoder passwordEncoder, FuncionarioRepository funcionarioRepository) {
        return args -> {

            if (usuarioRepository.findByCpf("11111111111") == null) {


                Usuario admin = new Usuario();

                admin.setNome("admin");
                admin.setCpf("11111111111");
                admin.setPassword(passwordEncoder.encode(adminPassword));
                admin.setTelefone("3111111111");
                admin.setRole(Roles.FUNCIONARIO);
                usuarioRepository.save(admin);

                Funcionario funcionario = new Funcionario();
                funcionario.setUsuario(admin);
                funcionarioRepository.save(funcionario);

                System.out.println("Usuário Admin padrão criado com sucesso!");
            } else {
                System.out.println("Usuário Admin já existe. Inicialização ignorada.");
            }
        };
    }
}