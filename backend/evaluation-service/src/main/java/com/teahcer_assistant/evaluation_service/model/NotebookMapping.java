package com.teahcer_assistant.evaluation_service.model;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class NotebookMapping {
    private int index; // 1, 2, 3, or 4
    private String studentId;
    private String studentCode;
    private String studentName;
}
