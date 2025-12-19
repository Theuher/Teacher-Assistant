package com.teahcer_assistant.question_service.controller;

import com.teahcer_assistant.question_service.model.Question;
import com.teahcer_assistant.question_service.service.QuestionService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/questions")
@CrossOrigin(origins = "*")
@RequiredArgsConstructor
public class QuestionController {

    private final QuestionService questionService;

    @PostMapping
    public ResponseEntity<?> createQuestion(
            @RequestHeader("X-Teacher-Id") String teacherId,
            @RequestParam(required = false) String questionText,
            @RequestParam(required = false) String questionImageUrl) {
        Question question = questionService.createQuestion(teacherId, questionText, questionImageUrl);
        Map<String, Object> response = new HashMap<>();
        response.put("message", "Question created successfully");
        response.put("question", question);
        return ResponseEntity.ok(response);
    }

    @GetMapping
    public ResponseEntity<List<Question>> getAllQuestions(
            @RequestHeader("X-Teacher-Id") String teacherId) {
        List<Question> questions = questionService.getAllQuestions(teacherId);
        return ResponseEntity.ok(questions);
    }
}

