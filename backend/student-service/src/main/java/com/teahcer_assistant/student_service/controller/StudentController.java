package com.teahcer_assistant.student_service.controller;

import com.teahcer_assistant.student_service.dto.StudentRequest;
import com.teahcer_assistant.student_service.model.Student;
import com.teahcer_assistant.student_service.service.StudentService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/students")
@CrossOrigin(origins = "*")
@RequiredArgsConstructor
public class StudentController {

    private final StudentService studentService;

    @PostMapping
    public ResponseEntity<?> createStudent(
            @RequestHeader("X-Teacher-Id") String teacherId,
            @Valid @RequestBody StudentRequest request) {
        try {
            Student student = studentService.createStudent(teacherId, request);
            Map<String, Object> response = new HashMap<>();
            response.put("message", "Student registered successfully");
            response.put("student", student);
            return ResponseEntity.status(HttpStatus.CREATED).body(response);
        } catch (RuntimeException e) {
            Map<String, String> error = new HashMap<>();
            error.put("message", e.getMessage());
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(error);
        }
    }

    @GetMapping
    public ResponseEntity<List<Student>> getAllStudents(
            @RequestHeader("X-Teacher-Id") String teacherId) {
        List<Student> students = studentService.getAllStudents(teacherId);
        return ResponseEntity.ok(students);
    }

    @GetMapping("/{id}")
    public ResponseEntity<?> getStudentById(
            @PathVariable String id,
            @RequestHeader("X-Teacher-Id") String teacherId) {
        Optional<Student> student = studentService.getStudentById(id, teacherId);
        
        if (student.isEmpty()) {
            Map<String, String> error = new HashMap<>();
            error.put("message", "Student not found");
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(error);
        }

        return ResponseEntity.ok(student.get());
    }

    @PutMapping("/{id}")
    public ResponseEntity<?> updateStudent(
            @PathVariable String id,
            @RequestHeader("X-Teacher-Id") String teacherId,
            @Valid @RequestBody StudentRequest request) {
        try {
            Student student = studentService.updateStudent(id, teacherId, request);
            Map<String, Object> response = new HashMap<>();
            response.put("message", "Student updated successfully");
            response.put("student", student);
            return ResponseEntity.ok(response);
        } catch (RuntimeException e) {
            Map<String, String> error = new HashMap<>();
            error.put("message", e.getMessage());
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(error);
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteStudent(
            @PathVariable String id,
            @RequestHeader("X-Teacher-Id") String teacherId) {
        try {
            studentService.deleteStudent(id, teacherId);
            Map<String, String> response = new HashMap<>();
            response.put("message", "Student deleted successfully");
            return ResponseEntity.ok(response);
        } catch (RuntimeException e) {
            Map<String, String> error = new HashMap<>();
            error.put("message", e.getMessage());
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(error);
        }
    }
}

