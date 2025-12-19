package com.teahcer_assistant.evaluation_service.dto;

import com.teahcer_assistant.evaluation_service.model.NotebookMapping;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import lombok.Data;

import java.util.List;

@Data
public class EvaluationRequest {
    private String questionText;
    private String questionImageUrl;
    
    @NotBlank(message = "Notebook image URL is required")
    private String notebookImageUrl;
    
    @NotNull(message = "Notebook mappings are required")
    @Size(min = 1, max = 4, message = "Must provide 1 to 4 notebook mappings")
    private List<NotebookMapping> notebookMappings;
}
