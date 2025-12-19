package com.teahcer_assistant.evaluation_service.controller;

import com.teahcer_assistant.evaluation_service.dto.EvaluationRequest;
import com.teahcer_assistant.evaluation_service.model.Evaluation;
import com.teahcer_assistant.evaluation_service.service.EvaluationService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/evaluation")
@CrossOrigin(origins = "*")
@RequiredArgsConstructor
public class EvaluationController {

    private final EvaluationService evaluationService;

    @PostMapping
    public ResponseEntity<?> createEvaluation(
            @RequestHeader("X-Teacher-Id") String teacherId,
            @Valid @RequestBody EvaluationRequest request) {
        try {
            Evaluation evaluation = evaluationService.createEvaluation(teacherId, request);
            Map<String, Object> response = new HashMap<>();
            response.put("message", "Evaluation submitted successfully");
            response.put("evaluation", evaluation);
            return ResponseEntity.status(HttpStatus.CREATED).body(response);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("message", "Failed to create evaluation: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(error);
        }
    }

    @GetMapping
    public ResponseEntity<List<Evaluation>> getAllEvaluations(
            @RequestHeader("X-Teacher-Id") String teacherId) {
        List<Evaluation> evaluations = evaluationService.getAllEvaluations(teacherId);
        return ResponseEntity.ok(evaluations);
    }

    @GetMapping("/{id}")
    public ResponseEntity<?> getEvaluationById(
            @PathVariable String id,
            @RequestHeader("X-Teacher-Id") String teacherId) {
        try {
            Evaluation evaluation = evaluationService.getEvaluationById(id, teacherId);
            return ResponseEntity.ok(evaluation);
        } catch (RuntimeException e) {
            Map<String, String> error = new HashMap<>();
            error.put("message", e.getMessage());
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(error);
        }
    }
}

