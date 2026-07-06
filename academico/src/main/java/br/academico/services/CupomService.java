package br.academico.services;

import br.academico.dtos.CupomRequestDTO;
import br.academico.dtos.CupomResponseDTO;
import br.academico.models.Cupom;
import br.academico.repositories.CupomRepository;
import jakarta.persistence.EntityNotFoundException;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.time.ZoneId;
import java.util.Date;
import java.util.List;

@Service
public class CupomService {

    private final CupomRepository cupomRepository;

    public CupomService(CupomRepository cupomRepository){
        this.cupomRepository = cupomRepository;
    }

    public CupomResponseDTO createCupom(CupomRequestDTO dto){

        Cupom cupom = new Cupom();

        Date currentDate=new Date();
        LocalDateTime localDateTime = LocalDateTime.ofInstant(currentDate.toInstant(), ZoneId.systemDefault());
        Date dateFromLocalDT = Date.from(localDateTime.atZone(ZoneId.systemDefault()).toInstant());

        if(dto.dataValidade().after(dateFromLocalDT)){
            cupom.setDataValidade(dto.dataValidade());
        }

        cupom.setDesconto(dto.desconto());
        cupom.setCodigo(dto.codigo());
        cupom.setDescricao(dto.descricao());

        return new CupomResponseDTO(cupomRepository.save(cupom));
    }

    public List<CupomResponseDTO> getCupons(){
        return cupomRepository.findAll()
                .stream()
                .map(CupomResponseDTO::new)
                .toList();
    }

    public CupomResponseDTO getCupomById(Long id){
        Cupom cupom = cupomRepository.findById(id).orElseThrow(() -> new EntityNotFoundException("Cupom não encontrado"));

        return new CupomResponseDTO(cupom);
    }

    public boolean deleteCupom(Long id){
        Cupom cupom = cupomRepository.findById(id).orElseThrow(() -> new EntityNotFoundException("Cupom não encontrado"));
        if(cupom == null){
            return false;
        }
        cupomRepository.delete(cupom);
        return true;
    }

    public CupomResponseDTO updateCupom(Long id, CupomRequestDTO dto){
        Cupom savedCupom = cupomRepository.findById(id).orElseThrow(() -> new EntityNotFoundException("Cupom não encontrado"));

        Date currentDate=new Date();
        LocalDateTime localDateTime = LocalDateTime.ofInstant(currentDate.toInstant(), ZoneId.systemDefault());
        Date dateFromLocalDT = Date.from(localDateTime.atZone(ZoneId.systemDefault()).toInstant());

        if(dto.dataValidade().after(dateFromLocalDT)){
            savedCupom.setDataValidade(dto.dataValidade());
        }

        savedCupom.setDesconto(dto.desconto());
        savedCupom.setCodigo(dto.codigo());
        savedCupom.setDescricao(dto.descricao());

        return new CupomResponseDTO(cupomRepository.save(savedCupom));
    }

    public CupomResponseDTO validateCupom(String codigo){
        Cupom cupom = cupomRepository.findByCodigo(codigo);

        if(cupom == null){
            return null;
        }

        Date currentDate=new Date();
        LocalDateTime localDateTime = LocalDateTime.ofInstant(currentDate.toInstant(), ZoneId.systemDefault());
        Date dateFromLocalDT = Date.from(localDateTime.atZone(ZoneId.systemDefault()).toInstant());

        if(dateFromLocalDT.after(cupom.getDataValidade())){
            return null;
        }

        if(codigo.compareTo(cupom.getCodigo()) != 0){
            return null;
        }

        return new CupomResponseDTO(cupom);
    }


}
