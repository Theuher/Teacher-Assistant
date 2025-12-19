package com.teahcer_assistant.student_service.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class StudentRequest {
    @NotBlank(message = "Class is required")
    private String className;
    
    @NotBlank(message = "Surname is required")
    private String surname;
    
    @NotBlank(message = "First name is required")
    private String firstName;
    
    @NotBlank(message = "Student code is required")
    private String studentCode;
    
    @NotBlank(message = "Phone is required")
    private String phone;
    
    @NotBlank(message = "Student number is required")
    private String studentNumber;
    
    @NotBlank(message = "Sex is required")
    private String sex;
    
    @NotBlank(message = "Parents phone number is required")
    private String parentsPhoneNumber;
}
