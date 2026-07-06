package br.academico.services;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.util.UUID;

@Service
public class FileStorageService {

    private final Path fileStorageLocation;

    public FileStorageService(@Value("${app.upload.dir}") String uploadDir) {
        this.fileStorageLocation = Paths.get(uploadDir).toAbsolutePath().normalize();

        try {
            Files.createDirectories(this.fileStorageLocation);
        } catch (Exception ex) {
            throw new RuntimeException("Não foi possível criar o diretório de upload.", ex);
        }
    }

    public String save(MultipartFile file) {

        String originalName = file.getOriginalFilename();
        if (originalName == null || originalName.contains("..")) {
            throw new RuntimeException("Nome de arquivo inválido: " + originalName);
        }


        String fileExtension = "";
        int i = originalName.lastIndexOf('.');
        if (i > 0) {
            fileExtension = originalName.substring(i);
        }
        String fileName = UUID.randomUUID().toString() + fileExtension;

        try {

            Path targetLocation = this.fileStorageLocation.resolve(fileName);
            Files.copy(file.getInputStream(), targetLocation, StandardCopyOption.REPLACE_EXISTING);


            return fileName;


        } catch (IOException ex) {
            throw new RuntimeException("Não foi possível salvar o arquivo " + fileName, ex);
        }
    }
}