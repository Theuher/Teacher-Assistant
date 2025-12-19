package com.teahcer_assistant.student_service.model;

import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import org.springframework.data.mongodb.core.index.Indexed;

import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@Document(collection = "students")
public class Student {
    @Id
    private String id;
    
    private String teacherId;
    
    private String className;
    
    private String surname;
    
    private String firstName;
    
    @Indexed(unique = true)
    private String studentCode;
    
    private String phone;
    
    private String studentNumber;
    
    private String sex; // Male, Female, Other
    
    private String parentsPhoneNumber;
    
    private LocalDateTime createdAt = LocalDateTime.now();
    private LocalDateTime updatedAt = LocalDateTime.now();
}
