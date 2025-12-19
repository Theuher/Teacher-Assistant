package com.teahcer_assistant.evaluation_service.repository;

import com.teahcer_assistant.evaluation_service.model.Evaluation;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface EvaluationRepository extends MongoRepository<Evaluation, String> {
    List<Evaluation> findByTeacherId(String teacherId);
}


