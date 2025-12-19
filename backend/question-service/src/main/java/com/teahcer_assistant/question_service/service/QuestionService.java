package com.teahcer_assistant.question_service.service;

import com.teahcer_assistant.question_service.model.Question;
import com.teahcer_assistant.question_service.repository.QuestionRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
public class QuestionService {

    private final QuestionRepository questionRepository;

    public Question createQuestion(String teacherId, String questionText, String questionImageUrl) {
        Question question = new Question();
        question.setTeacherId(teacherId);
        question.setQuestionText(questionText);
        question.setQuestionImageUrl(questionImageUrl);
        question.setCreatedAt(LocalDateTime.now());
        question.setUpdatedAt(LocalDateTime.now());

        return questionRepository.save(question);
    }

    public List<Question> getAllQuestions(String teacherId) {
        return questionRepository.findByTeacherId(teacherId);
    }
}

