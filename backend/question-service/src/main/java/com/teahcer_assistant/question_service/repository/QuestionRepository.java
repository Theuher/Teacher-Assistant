package com.teahcer_assistant.question_service.repository;

import com.teahcer_assistant.question_service.model.Question;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface QuestionRepository extends MongoRepository<Question, String> {
    List<Question> findByTeacherId(String teacherId);
}


