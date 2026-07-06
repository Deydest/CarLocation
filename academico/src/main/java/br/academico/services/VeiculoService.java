package br.academico.services;

import br.academico.dtos.ClienteResponseDTO;
import br.academico.dtos.VeiculoRequestDTO;
import br.academico.dtos.VeiculoResponseDTO;
import br.academico.models.Situacao;
import br.academico.models.Veiculo;
import br.academico.repositories.VeiculoRepository;
import jakarta.persistence.EntityNotFoundException;
import org.springframework.beans.BeanUtils;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class VeiculoService {

    private final VeiculoRepository veiculoRepository;

    public VeiculoService(VeiculoRepository veiculoRepository) {
        this.veiculoRepository = veiculoRepository;
    }

    public VeiculoResponseDTO createVeiculo(VeiculoRequestDTO dto) {
        Veiculo veiculo = new Veiculo();
        BeanUtils.copyProperties(dto, veiculo);
        Veiculo savedVeiculo = veiculoRepository.save(veiculo);
        return new VeiculoResponseDTO(savedVeiculo);
    }

    public List<VeiculoResponseDTO> getVeiculos() {
        return veiculoRepository.findAll()
                .stream()
                .map(VeiculoResponseDTO::new)
                .toList();
    }

    public VeiculoResponseDTO getVeiculoById(Long id) {
        return new VeiculoResponseDTO(veiculoRepository.findById(id).orElse(null));
    }

    public Boolean deleteVeiculo(Long id){
        Veiculo veiculo = veiculoRepository.findById(id).orElseThrow(() -> new EntityNotFoundException("Veículo não encontrado"));

        if (veiculo.getSituacao() == Situacao.ALUGADO) {
            return null;
        }

        veiculoRepository.delete(veiculo);
        return true;


    }

    public VeiculoResponseDTO updateVeiculo(Long id, VeiculoRequestDTO dto) {
        Veiculo veiculo = veiculoRepository.findById(id).orElseThrow(() -> new EntityNotFoundException("Veiculo não Encontrado"));

        veiculo.setFoto(dto.foto());
        veiculo.setPlaca(dto.placa());
        veiculo.setValorDiaria(dto.valorDiaria());
        veiculo.setDescricao(dto.descricao());

        return new VeiculoResponseDTO(veiculoRepository.save(veiculo));
    }
}
