package com.teahcer_assistant.evaluation_service.model;

import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;

@Data
@NoArgsConstructor
@Document(collection = "evaluations")
public class Evaluation {
    @Id
    private String id;
    
    private String teacherId;
    private String questionText;
    private String questionImageUrl;
    private String notebookImageUrl; // Contains 4 notebooks in 1 image
    private List<NotebookMapping> notebookMappings; // Maps index (1-4) to student
    private String summary;
    private Map<String, Object> foreignApiResponse;
    private String foreignApiStatus = "pending"; // pending, success, error
    private LocalDateTime createdAt = LocalDateTime.now();
    private LocalDateTime updatedAt = LocalDateTime.now();
}
