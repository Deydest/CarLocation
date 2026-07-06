package br.academico.models;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.PositiveOrZero;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.Getter;
import lombok.NoArgsConstructor;


@Data
@NoArgsConstructor
@AllArgsConstructor
@Getter
@Entity
@Table(name = "veiculo")
public class Veiculo {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank
    @Column(nullable = false)
    private String descricao;

    @NotBlank
    @Column(unique = true, nullable = false)
    private String placa;

    @NotNull
    @Column(nullable = false)
    private String foto;

    @NotNull
    @PositiveOrZero
    @Column(nullable = false)
    private Double valorDiaria;

    @NotNull
    @Column(nullable = false)
    private Situacao situacao;

    @NotNull
    @Column(nullable = false)
    private Long quilometragem;
}
