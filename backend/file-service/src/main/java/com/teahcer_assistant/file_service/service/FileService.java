package com.teahcer_assistant.file_service.service;

import com.teahcer_assistant.file_service.model.FileMetadata;
import com.teahcer_assistant.file_service.repository.FileMetadataRepository;
import lombok.RequiredArgsConstructor;
import org.apache.commons.io.FilenameUtils;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.time.LocalDateTime;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class FileService {

    @Value("${file.upload-dir:uploads}")
    private String uploadDir;

    @Value("${server.port:8083}")
    private String serverPort;

    private final FileMetadataRepository fileMetadataRepository;

    public FileMetadata saveFile(MultipartFile file, String teacherId) throws IOException {
        // Create upload directory if it doesn't exist
        Path uploadPath = Paths.get(uploadDir);
        if (!Files.exists(uploadPath)) {
            Files.createDirectories(uploadPath);
        }

        // Generate unique filename
        String originalFilename = file.getOriginalFilename();
        String extension = FilenameUtils.getExtension(originalFilename);
        String uniqueFileName = UUID.randomUUID().toString() + "." + extension;
        
        // Save file
        Path filePath = uploadPath.resolve(uniqueFileName);
        Files.copy(file.getInputStream(), filePath, StandardCopyOption.REPLACE_EXISTING);

        // Create file metadata
        FileMetadata metadata = new FileMetadata();
        metadata.setFileName(uniqueFileName);
        metadata.setOriginalFileName(originalFilename);
        metadata.setFileUrl("http://localhost:" + serverPort + "/api/files/" + uniqueFileName);
        metadata.setFileType(file.getContentType());
        metadata.setFileSize(file.getSize());
        metadata.setTeacherId(teacherId);
        metadata.setUploadedAt(LocalDateTime.now());

        return fileMetadataRepository.save(metadata);
    }

    public Path getFilePath(String fileName) {
        return Paths.get(uploadDir).resolve(fileName);
    }
}

