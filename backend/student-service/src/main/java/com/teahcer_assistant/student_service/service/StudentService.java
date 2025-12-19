package com.teahcer_assistant.student_service.service;

import com.teahcer_assistant.student_service.dto.StudentRequest;
import com.teahcer_assistant.student_service.model.Student;
import com.teahcer_assistant.student_service.repository.StudentRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class StudentService {

    private final StudentRepository studentRepository;

    public Student createStudent(String teacherId, StudentRequest request) {
        if (studentRepository.existsByStudentCode(request.getStudentCode())) {
            throw new RuntimeException("Student with this code already exists");
        }

        Student student = new Student();
        student.setTeacherId(teacherId);
        student.setClassName(request.getClassName());
        student.setSurname(request.getSurname());
        student.setFirstName(request.getFirstName());
        student.setStudentCode(request.getStudentCode());
        student.setPhone(request.getPhone());
        student.setStudentNumber(request.getStudentNumber());
        student.setSex(request.getSex());
        student.setParentsPhoneNumber(request.getParentsPhoneNumber());
        student.setCreatedAt(LocalDateTime.now());
        student.setUpdatedAt(LocalDateTime.now());

        return studentRepository.save(student);
    }

    public List<Student> getAllStudents(String teacherId) {
        return studentRepository.findByTeacherId(teacherId);
    }

    public Optional<Student> getStudentById(String id, String teacherId) {
        return studentRepository.findByIdAndTeacherId(id, teacherId);
    }

    public Student updateStudent(String id, String teacherId, StudentRequest request) {
        Optional<Student> studentOpt = studentRepository.findByIdAndTeacherId(id, teacherId);
        
        if (studentOpt.isEmpty()) {
            throw new RuntimeException("Student not found");
        }

        Student student = studentOpt.get();

        // Check if studentCode is being changed and if new code already exists
        if (!student.getStudentCode().equals(request.getStudentCode())) {
            if (studentRepository.existsByStudentCode(request.getStudentCode())) {
                throw new RuntimeException("Student with this code already exists");
            }
        }

        student.setClassName(request.getClassName());
        student.setSurname(request.getSurname());
        student.setFirstName(request.getFirstName());
        student.setStudentCode(request.getStudentCode());
        student.setPhone(request.getPhone());
        student.setStudentNumber(request.getStudentNumber());
        student.setSex(request.getSex());
        student.setParentsPhoneNumber(request.getParentsPhoneNumber());
        student.setUpdatedAt(LocalDateTime.now());

        return studentRepository.save(student);
    }

    public void deleteStudent(String id, String teacherId) {
        Optional<Student> studentOpt = studentRepository.findByIdAndTeacherId(id, teacherId);
        
        if (studentOpt.isEmpty()) {
            throw new RuntimeException("Student not found");
        }

        studentRepository.deleteById(id);
    }
}

