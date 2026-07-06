package br.academico.services;

import br.academico.dtos.LocacaoFinalizacaoRequestDTO;
import br.academico.dtos.LocacaoRequestDTO;
import br.academico.dtos.LocacaoResponseDTO;
import br.academico.models.*;
import br.academico.repositories.ClienteRepository;
import br.academico.repositories.CupomRepository;
import br.academico.repositories.LocacaoRepository;
import br.academico.repositories.VeiculoRepository;
import jakarta.persistence.EntityNotFoundException;
import org.springframework.beans.BeanUtils;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class LocacaoService {

    private final LocacaoRepository locacaoRepository;
    private final VeiculoRepository veiculoRepository;
    private final ClienteRepository clienteRepository;
    private final CupomRepository cupomRepository;

    public LocacaoService(LocacaoRepository locacaoRepository, VeiculoRepository veiculoRepository,
                          ClienteRepository clienteRepository, CupomRepository cupomRepository) {
        this.locacaoRepository = locacaoRepository;
        this.veiculoRepository = veiculoRepository;
        this.clienteRepository = clienteRepository;
        this.cupomRepository = cupomRepository;
    }

    public LocacaoResponseDTO createLocacao(LocacaoRequestDTO dto, String cpfCliente) {

        Veiculo veiculo = veiculoRepository.findById(dto.veiculoId())
                .orElseThrow(() -> new EntityNotFoundException("Veículo não encontrado"));

        Cliente cliente = clienteRepository.findByUsuarioCpf(cpfCliente)
                .orElseThrow(() -> new EntityNotFoundException("Cliente não encontrado"));

        Cupom cupom = null;
        if(dto.cupomId() != null){
            cupom = cupomRepository.findById(dto.cupomId())
                    .orElseThrow(() -> new EntityNotFoundException("Cupom não encontrado"));
        }


        if (veiculo.getSituacao() != Situacao.DISPONIVEL) {
            return null;
        }

        Locacao locacao = new Locacao();
        locacao.setVeiculo(veiculo);
        locacao.setCliente(cliente);
        locacao.setDataRetirada(dto.dataRetirada());
        locacao.setObservacao(null);
        locacao.setValorTotal(null);
        locacao.setDataEntrega(null);
        veiculo.setSituacao(Situacao.ALUGADO);
        if(cupom != null) {
            locacao.setCupom(cupom);
        }

        Locacao savedLocacao = locacaoRepository.save(locacao);
        return new  LocacaoResponseDTO(savedLocacao);
    }

    public List<LocacaoResponseDTO> getLocacoes() {
        return locacaoRepository.findAll().stream()
                .map(LocacaoResponseDTO::new)
                .toList();
    }

    public LocacaoResponseDTO updateLocacao(Long id) {
        return null;
    }

    public LocacaoResponseDTO getLocacaoById(Long id) {
        return new LocacaoResponseDTO(locacaoRepository.findById(id).orElseThrow(()-> new EntityNotFoundException("Locação não encontrada")));
    }

    public List<LocacaoResponseDTO> getLocacoesByCpf(String cpf) {
        return locacaoRepository.findAllByClienteUsuarioCpf(cpf)
                .stream()
                .map(LocacaoResponseDTO::new)
                .toList();
    }

    public LocacaoResponseDTO finalizarLocacao(Long id, LocacaoFinalizacaoRequestDTO dto) {
        Locacao locacao = locacaoRepository.findById(id).orElseThrow(() -> new EntityNotFoundException("Locação não encontrada"));

        if(!dto.dataEntrega().after(locacao.getDataRetirada())) {
            return null;
        }

        locacao.setDataEntrega(dto.dataEntrega());
        locacao.setValorTotal(dto.valorTotal());
        if(dto.observacao() != null && !dto.observacao().isBlank()) {
            locacao.setObservacao(dto.observacao());
        }
        locacao.getVeiculo().setSituacao(Situacao.DISPONIVEL);
        if(locacao.getVeiculo().getQuilometragem() >= dto.quilometragem()){
            return null;
        }

        locacao.getVeiculo().setQuilometragem(dto.quilometragem());
        return new LocacaoResponseDTO(locacaoRepository.save(locacao));
    }
}
