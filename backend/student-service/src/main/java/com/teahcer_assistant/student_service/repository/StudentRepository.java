package com.teahcer_assistant.student_service.repository;

import com.teahcer_assistant.student_service.model.Student;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface StudentRepository extends MongoRepository<Student, String> {
    List<Student> findByTeacherId(String teacherId);
    Optional<Student> findByIdAndTeacherId(String id, String teacherId);
    boolean existsByStudentCode(String studentCode);
    Optional<Student> findByStudentCode(String studentCode);
}


