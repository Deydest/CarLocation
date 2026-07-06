package br.academico.controllers;

import br.academico.services.FileStorageService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.servlet.support.ServletUriComponentsBuilder;

import java.util.Map;

@RestController
@RequestMapping("/api/storage")
@CrossOrigin(origins = "http://localhost:4200")
public class StorageController {

    private final FileStorageService fileStorageService;

    public StorageController(FileStorageService fileStorageService) {
        this.fileStorageService = fileStorageService;
    }

    @PostMapping("/upload")
    public ResponseEntity<Map<String, String>> uploadFile(@RequestParam("file") MultipartFile file) {
        String fileName = fileStorageService.save(file);


        String fileUrl = ServletUriComponentsBuilder.fromCurrentContextPath()
                .path("/imagens/")
                .path(fileName)
                .toUriString();

        return ResponseEntity.ok(Map.of("path", fileUrl));
    }
}