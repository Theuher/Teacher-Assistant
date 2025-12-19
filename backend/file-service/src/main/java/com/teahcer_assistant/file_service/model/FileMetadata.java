package com.teahcer_assistant.file_service.model;

import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@Document(collection = "file_metadata")
public class FileMetadata {
    @Id
    private String id;
    
    private String fileName;
    private String originalFileName;
    private String fileUrl;
    private String fileType;
    private Long fileSize;
    private String teacherId;
    private LocalDateTime uploadedAt = LocalDateTime.now();
}
