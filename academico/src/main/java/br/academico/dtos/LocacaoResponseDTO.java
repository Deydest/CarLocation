package br.academico.dtos;

import br.academico.models.Locacao;

import java.util.Date;

public record LocacaoResponseDTO(
        Long id,
        Date dataRetirada,
        Date dataEntrega,
        Double valorTotal,
        String observacao,
        VeiculoResponseDTO veiculo,
        ClienteResponseDTO cliente,
        CupomResponseDTO cupom) {


    public LocacaoResponseDTO(Locacao locacao){
        this(
                locacao.getId(),
                locacao.getDataRetirada(),
                locacao.getDataEntrega(),
                locacao.getValorTotal(),
                locacao.getObservacao(),
                (locacao.getVeiculo() != null)
                    ? new VeiculoResponseDTO(locacao.getVeiculo()) : null,
                (locacao.getCliente() != null)
                        ? new ClienteResponseDTO(
                                locacao.getCliente().getUsuario().getNome(),
                                locacao.getCliente().getUsuario().getCpf(),
                                locacao.getCliente().getUsuario().getCpf()) : null,
                (locacao.getCupom() != null)
                        ? new CupomResponseDTO(locacao.getCupom()) : null
        );
    }
}
